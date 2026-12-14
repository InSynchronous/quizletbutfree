(function () {
  "use strict";

  // ----- Live presence and invitations -----
  const LOBBY_CHANNEL = "quizzy-internal-lobby-v3";
  const CHALLENGE_CHANNEL = "quizzy-internal-challenges-v3";
  const PRESENCE_VERSION = 3;
  const presenceID = (() => {
    try {
      if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    } catch (_) {}
    return `visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  })();
  const players = new Map();
  const presenceCountEl = document.getElementById("presence-count");
  const presenceEl = document.getElementById("presence");
  let presenceAvailable = false;
  let myName = "";
  let lastOnlineSignature = "";
  let pubnub = null;

  function loadName() {
    try {
      return localStorage.getItem("quizzy-screen-name") || "";
    } catch (_) {
      return "";
    }
  }

  function makeGuestName() {
    return `Guest ${Math.floor(1000 + Math.random() * 9000)}`;
  }

  myName = loadName() || makeGuestName();
  try {
    localStorage.setItem("quizzy-screen-name", myName);
  } catch (_) {}

  function renderPresence() {
    if (!players.has(presenceID)) {
      players.set(presenceID, { id: presenceID, name: myName, seenAt: Date.now() });
    }
    if (presenceCountEl) presenceCountEl.textContent = presenceAvailable ? String(players.size) : "—";
    presenceEl?.classList.toggle("unavailable", !presenceAvailable);
    presenceEl?.setAttribute(
      "aria-label",
      presenceAvailable
        ? `${players.size} online. Open the player list.`
        : "— online. Player list unavailable. Open for details."
    );
    presenceEl?.setAttribute(
      "title",
      presenceAvailable
        ? `${players.size} ${players.size === 1 ? "player" : "players"} online now`
        : "Live player list is unavailable"
    );
    renderOnlinePlayers();
  }

  async function refreshPresence() {
    if (!pubnub) return;
    try {
      const result = await pubnub.hereNow({
        channels: [LOBBY_CHANNEL],
        includeUUIDs: true,
        includeState: true
      });
      const occupants = result.channels?.[LOBBY_CHANNEL]?.occupants || [];
      players.clear();
      occupants.forEach((occupant) => {
        players.set(occupant.uuid, {
          id: occupant.uuid,
          name: occupant.state?.name || (occupant.uuid === presenceID ? myName : "Anonymous"),
          seenAt: Date.now()
        });
      });
      presenceAvailable = true;
    } catch (_) {
      presenceAvailable = false;
    }
    renderPresence();
  }

  async function syncNameState() {
    if (!pubnub || !presenceAvailable) return;
    try {
      await pubnub.setState({ channels: [LOBBY_CHANNEL], state: { name: myName } });
      await refreshPresence();
    } catch (_) {}
  }

  async function publishChallenge(payload) {
    if (!pubnub) throw new Error("Live service unavailable");
    await pubnub.publish({ channel: CHALLENGE_CHANNEL, message: payload });
  }

  function initPresence() {
    renderPresence();
    if (typeof PubNub === "undefined") {
      presenceAvailable = false;
      renderPresence();
      return;
    }
    pubnub = new PubNub({
      subscribeKey: "demo",
      publishKey: "demo",
      uuid: presenceID,
      presenceTimeout: 60,
      heartbeatInterval: 20
    });
    pubnub.addListener({
      status: (status) => {
        if (status.category === "PNConnectedCategory" || status.category === "PNReconnectedCategory") {
          presenceAvailable = true;
          syncNameState();
          refreshPresence();
        } else if (status.category === "PNNetworkDownCategory" || status.category === "PNNetworkIssuesCategory") {
          presenceAvailable = false;
          renderPresence();
        }
      },
      presence: (event) => {
        if (event.channel === LOBBY_CHANNEL) refreshPresence();
      },
      message: (event) => {
        if (event.channel !== CHALLENGE_CHANNEL) return;
        const message = event.message;
        if (!message || message.v !== PRESENCE_VERSION) return;
        if (message.type === "challenge" && message.to === presenceID) receiveChallenge(message);
        else if (message.type === "challengeDeclined" && message.to === presenceID) receiveChallengeDecline(message);
      }
    });
    pubnub.subscribe({
      channels: [LOBBY_CHANNEL, CHALLENGE_CHANNEL],
      withPresence: true
    });
    setInterval(refreshPresence, 15000);
  }

  // ----- Shared elements -----
  const elf = (id) => document.getElementById(id);
  const duelEl = elf("duel");
  const duelCodeInput = elf("duel-code");
  const duelRoomEl = elf("duel-room");
  const duelStatusEl = elf("duel-status");
  const duelErrorEl = elf("duel-error");
  const duelRoomCodeEl = elf("duel-room-code");
  const duelHostControlsEl = elf("duel-host-controls");
  const duelQuizSelect = elf("duel-quiz-select");
  const duelStartBtn = elf("duel-start");
  const duelYouEl = elf("duel-you");
  const duelThemEl = elf("duel-them");
  const duelOpponentProgressEl = elf("duel-opponent-progress");
  const duelResultEl = elf("duel-result");
  const onlineEl = elf("online-panel");
  const onlineListEl = elf("online-list");
  const onlineEmptyEl = elf("online-empty");
  const onlineNameInput = elf("online-name");
  const onlineStatusEl = elf("online-status");
  const onlineIncomingEl = elf("online-incoming");
  const onlineChallengerEl = elf("online-challenger");
  const onlineQuizSelect = elf("online-quiz-select");
  const onlinePartyCodeEl = elf("online-party-code");
  const onlinePartyEl = elf("online-party");

  let peer = null;
  let connection = null;
  let role = null;
  let currentRoomCode = "";
  let matchActive = false;
  let localFinished = false;
  let localFinishedData = null;
  let remoteFinished = null;
  let hostScore = 0;
  let guestScore = 0;
  let roundState = { host: null, guest: null };
  let roundLockedQuestion = null;
  let pendingIncoming = null;
  let outgoingChallenge = null;
  let autoStartQuizId = null;
  let broadcast = null;
  const broadcastToken = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  function setStatus(text) {
    if (duelStatusEl) duelStatusEl.textContent = text;
  }

  function setOnlineStatus(text) {
    if (onlineStatusEl) onlineStatusEl.textContent = text;
  }

  function setError(text) {
    if (!duelErrorEl) return;
    duelErrorEl.textContent = text || "";
    duelErrorEl.hidden = !text;
  }

  let dialogReturnFocus = null;

  function rememberDialogFocus() {
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest("#duel, #online-panel")) {
      dialogReturnFocus = active;
    }
  }

  function restoreDialogFocus() {
    const target = dialogReturnFocus;
    dialogReturnFocus = null;
    if (target && document.contains(target)) target.focus({ preventScroll: true });
  }

  function openDuel() {
    if (!duelEl) return;
    rememberDialogFocus();
    const shop = document.getElementById("shop");
    if (shop) shop.hidden = true;
    duelEl.hidden = false;
    setError("");
    populateQuizSelect(duelQuizSelect);
    duelCodeInput?.focus();
  }

  function closeDuel() {
    if (duelEl) duelEl.hidden = true;
    restoreDialogFocus();
  }

  function openOnlinePanel() {
    if (!onlineEl) return;
    rememberDialogFocus();
    const shop = document.getElementById("shop");
    if (shop) shop.hidden = true;
    onlineEl.hidden = false;
    if (onlineNameInput) onlineNameInput.value = myName;
    populateQuizSelect(onlineQuizSelect);
    renderOnlinePlayers(true);
    onlineNameInput?.focus();
  }

  function closeOnlinePanel() {
    if (onlineEl) onlineEl.hidden = true;
    restoreDialogFocus();
  }

  function updatePartyCode() {
    if (onlinePartyCodeEl) onlinePartyCodeEl.textContent = currentRoomCode || "-----";
    if (onlinePartyEl) onlinePartyEl.hidden = !currentRoomCode;
  }

  function ensureParty() {
    if (matchActive) return;
    if (role === "host" && currentRoomCode) {
      updatePartyCode();
      return;
    }
    resetConnection();
    role = "host";
    currentRoomCode = makeRoomCode();
    autoStartQuizId = challengeQuizId();
    setupBroadcastFallback(currentRoomCode);
    openRoomPeer(currentRoomCode, true);
    updatePartyCode();
    setOnlineStatus("Party ready. Challenge someone from the list.");
  }

  function openDuelHub() {
    openOnlinePanel();
    ensureParty();
  }

  function openJoinDuel() {
    closeOnlinePanel();
    openDuel();
  }

  function createNewParty() {
    if (matchActive) {
      setOnlineStatus("Finish the current match first.");
      return;
    }
    resetConnection();
    ensureParty();
    showToast("New party created.");
  }

  function showToast(message) {
    const toast = elf("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function populateQuizSelect(select) {
    if (!select || select.options.length) return;
    const rank = (id) => {
      if (id === "christmas-carol-vocab") return 0;
      if (id === "christmas-carol-all") return 1;
      if (id.startsWith("christmas-carol-")) return 2;
      return 3;
    };
    const insertionOrder = new Map(Object.keys(QUIZZES).map((id, index) => [id, index]));
    const sorted = Object.values(QUIZZES).sort((a, b) => {
      const rankDiff = rank(a.id) - rank(b.id);
      return rankDiff || insertionOrder.get(a.id) - insertionOrder.get(b.id);
    });
    const groups = new Map();
    sorted.forEach((quiz) => {
      if (quiz.id === "manzanar-all") return;
      const name = quiz.type === "flashcards"
        ? "The Odyssey"
        : quiz.title.includes("—")
          ? quiz.title.split("—")[0].trim()
          : quiz.title;
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(quiz);
    });
    groups.forEach((quizzes, name) => {
      const group = document.createElement("optgroup");
      group.label = name;
      quizzes.forEach((quiz) => {
        const option = document.createElement("option");
        option.value = quiz.id;
        option.textContent = quiz.title;
        group.appendChild(option);
      });
      select.appendChild(group);
    });
  }

  function renderOnlinePlayers(force = false) {
    if (!onlineListEl) return;
    const visible = [...players.values()]
      .sort((a, b) => (a.id === presenceID ? -1 : b.id === presenceID ? 1 : a.name.localeCompare(b.name)));
    const signature = visible.map((p) => `${p.id}|${p.name}`).join(";");
    if (!force && signature === lastOnlineSignature) return;
    lastOnlineSignature = signature;
    onlineListEl.replaceChildren();
    if (onlineEmptyEl) onlineEmptyEl.hidden = visible.length > 0;

    visible.forEach((player) => {
      const item = document.createElement("li");
      item.className = "online-player";
      const dot = document.createElement("span");
      dot.className = "presence-dot";
      dot.setAttribute("aria-hidden", "true");
      const name = document.createElement("span");
      name.className = "online-player-name";
      name.textContent = player.name || "Anonymous";
      item.append(dot, name);
      if (player.id === presenceID) {
        const you = document.createElement("span");
        you.className = "online-player-you";
        you.textContent = "You";
        item.appendChild(you);
      } else {
        const challenge = document.createElement("button");
        challenge.className = "button button-secondary";
        challenge.type = "button";
        challenge.textContent = "Challenge";
        challenge.disabled = false;
        challenge.setAttribute("aria-label", `Challenge ${player.name || "Anonymous"} to a duel`);
        challenge.addEventListener("click", () => challengePlayer(player));
        item.appendChild(challenge);
      }
      onlineListEl.appendChild(item);
    });

    if (onlineEmptyEl) {
      onlineEmptyEl.textContent = presenceAvailable
        ? "No other players online yet."
        : "Connecting to the live player list…";
    }
  }

  function setMyName(value) {
    const cleaned = value.trim().replace(/\s+/g, " ").slice(0, 20);
    if (!cleaned) return;
    myName = cleaned;
    try {
      localStorage.setItem("quizzy-screen-name", myName);
    } catch (_) {}
    setOnlineStatus("Screen name saved.");
    lastOnlineSignature = "";
    syncNameState();
  }

  function makeRoomCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    const bytes = new Uint32Array(5);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(bytes);
    for (let i = 0; i < 5; i++) {
      const value = bytes[i] || Math.floor(Math.random() * alphabet.length);
      code += alphabet[value % alphabet.length];
    }
    return code;
  }

  function peerIDForRoom(code) {
    return `quizzy-internal-duel-v1-${code}`;
  }

  const PEER_OPTIONS = {
    debug: 0,
    config: {
      iceServers: [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "stun:global.stun.twilio.com:3478" },
        {
          urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443", "turn:openrelay.metered.ca:443?transport=tcp"],
          username: "openrelayproject",
          credential: "openrelayproject"
        }
      ]
    }
  };

  function resetConnection() {
    try {
      connection?.close();
    } catch (_) {}
    try {
      broadcast?.close();
    } catch (_) {}
    broadcast = null;
    try {
      peer?.destroy();
    } catch (_) {}
    connection = null;
    peer = null;
    role = null;
    currentRoomCode = "";
    matchActive = false;
    localFinished = false;
    localFinishedData = null;
    remoteFinished = null;
    hostScore = 0;
    guestScore = 0;
    roundState = { host: null, guest: null };
    roundLockedQuestion = null;
    pendingIncoming = null;
    outgoingChallenge = null;
    autoStartQuizId = null;
    if (onlineIncomingEl) onlineIncomingEl.hidden = true;
    updatePartyCode();
  }

  function showRoom(code, isHost) {
    if (duelRoomCodeEl) duelRoomCodeEl.textContent = code;
    if (duelRoomEl) duelRoomEl.hidden = false;
    if (duelHostControlsEl) duelHostControlsEl.hidden = !isHost;
    if (duelStartBtn) duelStartBtn.disabled = true;
  }

  function handleConnectionClose() {
    if (duelStartBtn) duelStartBtn.disabled = true;
    if (matchActive) {
      if (duelResultEl) {
        duelResultEl.hidden = false;
        duelResultEl.textContent = "Opponent disconnected.";
      }
      setStatus("Opponent disconnected.");
    } else {
      setStatus("Opponent disconnected. Waiting for someone to join.");
      setOnlineStatus("Player disconnected.");
      connection = null;
      pendingIncoming = null;
      outgoingChallenge = null;
      if (onlineIncomingEl) onlineIncomingEl.hidden = true;
    }
  }

  function attachSocket(conn) {
    let announced = false;
    const announceOpen = () => {
      if (announced) return;
      announced = true;
      if (connection && connection !== conn && connection.open) {
        try {
          conn.close();
        } catch (_) {}
        return;
      }
      connection = conn;
      if (role === "host") {
        setError("");
        setStatus("Opponent connected.");
        setOnlineStatus("Opponent connected.");
        if (duelStartBtn) duelStartBtn.disabled = false;
        if (autoStartQuizId) {
          const quizId = autoStartQuizId;
          autoStartQuizId = null;
          setOnlineStatus("Opponent connected. Starting…");
          startHostMatch(quizId);
        }
      } else if (role === "guest") {
        setError("");
        setStatus("Connected. Waiting for the host to start.");
        setOnlineStatus("Connected. Waiting for the host to start.");
      }
    };
    conn.on("open", announceOpen);
    if (conn.open) announceOpen();
    conn.on("data", (message) => {
      if (connection === conn) handleSocketMessage(message);
    });
    conn.on("close", () => {
      if (connection === conn) handleConnectionClose();
    });
    conn.on("error", () => {
      if (connection === conn) setError("The peer connection reported an error.");
    });
  }

  function setupBroadcastFallback(code) {
    if (typeof BroadcastChannel === "undefined") return;
    try {
      const channel = new BroadcastChannel(`quizzy-duel-${code}`);
      const listeners = { open: [], data: [], close: [] };
      const emit = (name, payload) => listeners[name].forEach((fn) => fn(payload));
      const transport = {
        open: false,
        on(name, fn) {
          if (listeners[name]) listeners[name].push(fn);
        },
        send(message) {
          channel.postMessage({ token: broadcastToken, kind: "data", message });
        },
        close() {
          try {
            channel.close();
          } catch (_) {}
          transport.open = false;
          emit("close");
        }
      };
      channel.onmessage = (event) => {
        const message = event.data;
        if (!message || message.token === broadcastToken) return;
        if (message.kind === "hello") {
          channel.postMessage({ token: broadcastToken, kind: "ack" });
          if (!transport.open) {
            transport.open = true;
            emit("open");
          }
        } else if (message.kind === "ack") {
          if (!transport.open) {
            transport.open = true;
            emit("open");
          }
        } else if (message.kind === "data") {
          if (!transport.open) {
            transport.open = true;
            emit("open");
          }
          emit("data", message.message);
        }
      };
      broadcast = transport;
      channel.postMessage({ token: broadcastToken, kind: "hello" });
      attachSocket(transport);
    } catch (_) {
      broadcast = null;
    }
  }

  function challengeQuizId() {
    return onlineQuizSelect?.value || duelQuizSelect?.value || "manzanar-1-5";
  }

  function challengePlayer(player) {
    if (matchActive) {
      setOnlineStatus("Finish the current match first.");
      return;
    }
    ensureParty();
    const quizId = challengeQuizId();
    autoStartQuizId = quizId;
    outgoingChallenge = {
      targetId: player.id,
      targetName: player.name || "Player",
      quizId
    };
    setOnlineStatus(`Waiting for ${player.name || "the other player"} to accept.`);
    publishChallenge({
      type: "challenge",
      v: PRESENCE_VERSION,
      to: player.id,
      fromId: presenceID,
      fromName: myName,
      roomCode: currentRoomCode,
      quizId
    }).catch(() => setOnlineStatus("Could not send the challenge."));
  }

  function receiveChallenge(message) {
    if (matchActive || pendingIncoming) {
      publishChallenge({ type: "challengeDeclined", v: PRESENCE_VERSION, to: message.fromId }).catch(() => {});
      return;
    }
    pendingIncoming = {
      fromId: message.fromId,
      fromName: String(message.fromName || "Another player").slice(0, 20),
      roomCode: String(message.roomCode || ""),
      quizId: String(message.quizId || "")
    };
    if (onlineChallengerEl) onlineChallengerEl.textContent = pendingIncoming.fromName;
    if (onlineIncomingEl) onlineIncomingEl.hidden = false;
    openOnlinePanel();
    setOnlineStatus(`${pendingIncoming.fromName} wants to race.`);
    window.QuizzySound?.notify();
    elf("online-accept")?.focus();
  }

  function receiveChallengeDecline(message) {
    if (!outgoingChallenge || message.fromId !== outgoingChallenge.targetId) return;
    setOnlineStatus(`${outgoingChallenge.targetName} declined the challenge. Your party is still open.`);
    outgoingChallenge = null;
    autoStartQuizId = challengeQuizId();
  }

  function acceptIncomingChallenge() {
    if (!pendingIncoming?.roomCode) return;
    const challenge = pendingIncoming;
    pendingIncoming = null;
    if (onlineIncomingEl) onlineIncomingEl.hidden = true;
    closeOnlinePanel();
    resetConnection();
    role = "guest";
    currentRoomCode = challenge.roomCode;
    setupBroadcastFallback(currentRoomCode);
    joinRoomPeer(currentRoomCode, true);
  }

  function declineIncomingChallenge() {
    if (!pendingIncoming) return;
    publishChallenge({ type: "challengeDeclined", v: PRESENCE_VERSION, to: pendingIncoming.fromId }).catch(() => {});
    pendingIncoming = null;
    if (onlineIncomingEl) onlineIncomingEl.hidden = true;
    setOnlineStatus("Challenge declined.");
  }

  function handleSocketMessage(message) {
    if (!message || typeof message.type !== "string") return;
    if (message.type === "start" && role === "guest") {
      if (typeof message.quizId !== "string" || !Array.isArray(message.order)) return;
      startLocalMatch(message.quizId, message.order);
      return;
    }
    if (message.type === "answer" && role === "host") {
      const question = Number(message.question) || 0;
      if (question === roundLockedQuestion) return;
      roundState.guest = {
        correct: Boolean(message.correct),
        elapsed: Number(message.elapsed) || 0,
        question
      };
      maybeResolveRound();
      return;
    }
    if (message.type === "roundResult") {
      applyRoundResult(message);
      return;
    }
    if (message.type === "ttt-start" && role === "guest") {
      window.QuizzyApp?.beginDuelBreak("guest", Number(message.index));
      return;
    }
    if (message.type === "ttt-move") {
      window.QuizzyApp?.applyDuelBreakMove(Number(message.cell));
      return;
    }
    if (message.type === "ttt-timeout") {
      window.QuizzyApp?.applyDuelBreakTimeout();
      return;
    }
    if (message.type === "ttt-done") {
      window.QuizzyApp?.resumeDuelBreak();
      return;
    }
    if (message.type === "finish") {
      remoteFinished = { score: Number(message.score) || 0, total: Number(message.total) || 0 };
      if (localFinished) showComparison();
      else if (duelResultEl) {
        duelResultEl.hidden = false;
        duelResultEl.textContent = `Opponent finished with ${remoteFinished.score}. Complete your questions to compare scores.`;
      }
      return;
    }
    if (message.type === "quit") {
      if (duelResultEl) {
        duelResultEl.hidden = false;
        duelResultEl.textContent = "Opponent left the match.";
      }
      setStatus("Opponent left.");
      setOnlineStatus("Opponent left the match.");
      if (duelStartBtn) duelStartBtn.disabled = true;
    }
  }

  function openRoomPeer(code, forChallenge = false) {
    if (typeof Peer === "undefined") {
      if (forChallenge) setOnlineStatus("PeerJS did not load. Retrying with same-browser mode only.");
      else setError("PeerJS could not load. Check the network connection.");
      return;
    }
    setStatus(forChallenge ? "Waiting for the opponent…" : "Creating room…");
    try {
      peer = new Peer(peerIDForRoom(code), PEER_OPTIONS);
    } catch (_) {
      if (forChallenge) setOnlineStatus("The room could not be created.");
      else setError("The room could not be created.");
      return;
    }
    peer.on("open", () => {
      setStatus(forChallenge ? "Waiting for the opponent to accept." : "Room ready. Waiting for an opponent.");
    });
    peer.on("connection", (conn) => {
      if (connection?.open) {
        conn.close();
        return;
      }
      attachSocket(conn);
    });
    peer.on("error", (error) => {
      const message = error?.type === "unavailable-id"
        ? "That room code is already in use."
        : error?.type === "peer-unavailable"
          ? "The other player could not be found."
          : `Connection error: ${error?.type || "unknown"}`;
      if (forChallenge) setOnlineStatus(message);
      else setError(message);
    });
    peer.on("disconnected", () => {
      try {
        peer.reconnect();
      } catch (_) {}
    });
  }

  function joinRoomPeer(code, forChallenge = false) {
    if (typeof Peer === "undefined") {
      if (!forChallenge) setError("PeerJS could not load. Check the network connection.");
      return;
    }
    setStatus(forChallenge ? "Joining the challenge…" : "Connecting…");
    let myPeer = null;
    try {
      myPeer = new Peer(PEER_OPTIONS);
      peer = myPeer;
    } catch (_) {
      if (forChallenge) setOnlineStatus("Could not create a peer connection.");
      else setError("Could not create a peer connection.");
      return;
    }
    let attempts = 0;
    const maxAttempts = 6;
    const connectToRoom = () => {
      if (!myPeer || myPeer.destroyed) return;
      try {
        attachSocket(myPeer.connect(peerIDForRoom(code), { reliable: true }));
      } catch (_) {}
    };
    myPeer.on("open", connectToRoom);
    myPeer.on("error", (error) => {
      const isUnavailable = error?.type === "peer-unavailable";
      if (isUnavailable && attempts < maxAttempts - 1 && !connection?.open) {
        attempts++;
        setStatus("Looking for the room…");
        if (forChallenge) setOnlineStatus("Waiting for the opponent's room to come online…");
        setTimeout(() => {
          if (!myPeer.destroyed && !connection?.open) connectToRoom();
        }, 400 * attempts);
        return;
      }
      const message = error?.type === "peer-unavailable"
        ? "No room found with that code."
        : error?.type === "unavailable-id"
          ? "Connection already in use. Try again."
          : `Connection error: ${error?.type || "unknown"}`;
      if (forChallenge) setOnlineStatus(message);
      else setError(message);
    });
  }

  function hostRoom() {
    resetConnection();
    role = "host";
    currentRoomCode = makeRoomCode();
    showRoom(currentRoomCode, true);
    setError("");
    setupBroadcastFallback(currentRoomCode);
    openRoomPeer(currentRoomCode, false);
  }

  function joinRoom() {
    const code = (duelCodeInput?.value || "").trim().toUpperCase();
    if (!/^[A-Z2-9]{5}$/.test(code)) {
      setError("Enter the five-character room code.");
      return;
    }
    resetConnection();
    role = "guest";
    currentRoomCode = code;
    showRoom(code, false);
    setError("");
    setupBroadcastFallback(currentRoomCode);
    joinRoomPeer(currentRoomCode, false);
  }

  function shuffleCopy(values) {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function quizLength(quizId, seen = new Set()) {
    const quiz = QUIZZES[quizId];
    if (!quiz || seen.has(quizId)) return 0;
    if (Array.isArray(quiz.composeFrom)) {
      const nextSeen = new Set(seen).add(quizId);
      return quiz.composeFrom.reduce((total, id) => total + quizLength(id, nextSeen), 0);
    }
    return quiz.type === "flashcards"
      ? (quiz.cards || (typeof CARDS !== "undefined" ? CARDS : [])).length
      : (quiz.questions || []).length;
  }

  function startHostMatch(quizId) {
    if (!connection?.open) {
      setError("No opponent is connected.");
      return;
    }
    const count = quizLength(quizId);
    if (!count) {
      const message = "That quiz has no questions to race.";
      setError(message);
      setOnlineStatus(message);
      return;
    }
    const questionOrder = shuffleCopy([...Array(count).keys()]);
    try {
      connection.send({ type: "start", quizId, order: questionOrder });
    } catch (_) {
      setError("The match could not be started.");
      return;
    }
    startLocalMatch(quizId, questionOrder);
  }

  function startLocalMatch(quizId, questionOrder) {
    matchActive = true;
    localFinished = false;
    localFinishedData = null;
    remoteFinished = null;
    hostScore = 0;
    guestScore = 0;
    roundState = { host: null, guest: null };
    roundLockedQuestion = null;
    outgoingChallenge = null;
    if (duelYouEl) duelYouEl.textContent = "0";
    if (duelThemEl) duelThemEl.textContent = "0";
    if (duelOpponentProgressEl) duelOpponentProgressEl.textContent = "First correct answer wins the round.";
    if (duelResultEl) {
      duelResultEl.hidden = true;
      duelResultEl.textContent = "";
    }
    closeDuel();
    closeOnlinePanel();
    window.QuizzyApp?.startDuelMatch(quizId, questionOrder);
  }

  function maybeResolveRound() {
    if (role !== "host") return;
    const host = roundState.host;
    const guest = roundState.guest;
    const hostCorrect = Boolean(host?.correct);
    const guestCorrect = Boolean(guest?.correct);

    if (!hostCorrect && !guestCorrect && (!host || !guest)) return;
    let winner = "tie";
    if (hostCorrect && guestCorrect) {
      if ((host.elapsed || 0) < (guest.elapsed || 0)) winner = "host";
      else if ((guest.elapsed || 0) < (host.elapsed || 0)) winner = "guest";
    } else if (hostCorrect) {
      winner = "host";
    } else if (guestCorrect) {
      winner = "guest";
    }

    const question = host?.question || guest?.question || 0;
    if (question === roundLockedQuestion) return;
    roundLockedQuestion = question;
    if (winner === "host") hostScore++;
    if (winner === "guest") guestScore++;
    const result = { type: "roundResult", winner, hostScore, guestScore, question };
    try {
      connection?.send(result);
    } catch (_) {}
    applyRoundResult(result);
  }

  function applyRoundResult(message) {
    const winner = message.winner;
    hostScore = Number(message.hostScore) || 0;
    guestScore = Number(message.guestScore) || 0;
    if (duelYouEl) duelYouEl.textContent = String(role === "guest" ? guestScore : hostScore);
    if (duelThemEl) duelThemEl.textContent = String(role === "guest" ? hostScore : guestScore);
    if (duelOpponentProgressEl) {
      duelOpponentProgressEl.textContent = `Round ${Number(message.question) || 0} complete`;
    }
    roundState = { host: null, guest: null };
    const youWon = winner === role;
    const tie = winner === "tie";
    const myScore = role === "guest" ? guestScore : hostScore;
    window.QuizzyApp?.applyDuelRoundResult({ youWon, tie, score: myScore });
  }

  function onLocalAnswer(data) {
    if (!matchActive || !window.QuizzyApp?.isDuelSession()) return;
    const question = Number(data.answered) || 0;
    if (question === roundLockedQuestion) return;
    if (role === "host") {
      roundState.host = { correct: Boolean(data.correct), elapsed: Number(data.elapsed) || 0, question };
      maybeResolveRound();
    } else if (role === "guest") {
      try {
        connection?.send({
          type: "answer",
          correct: Boolean(data.correct),
          elapsed: Number(data.elapsed) || 0,
          question
        });
      } catch (_) {}
    }
  }

  function showComparison() {
    if (!remoteFinished || !localFinishedData || !duelResultEl) return;
    const ownScore = localFinishedData.score;
    const outcome = ownScore > remoteFinished.score ? "You win." : ownScore < remoteFinished.score ? "Opponent wins." : "Tie.";
    duelResultEl.hidden = false;
    duelResultEl.textContent = `You scored ${ownScore}. Opponent scored ${remoteFinished.score}. ${outcome}`;
  }

  function onLocalFinish(data) {
    if (!matchActive || !window.QuizzyApp?.isDuelSession()) return;
    localFinished = true;
    localFinishedData = { score: data.score, total: data.total };
    try {
      connection?.send({ type: "finish", score: data.score, total: data.total });
    } catch (_) {}
    if (remoteFinished) {
      showComparison();
    } else if (duelResultEl) {
      duelResultEl.hidden = false;
      duelResultEl.textContent = "Finished. Waiting for the opponent to finish.";
    }
  }

  function leaveDuel() {
    if (connection?.open && matchActive) {
      try {
        connection.send({ type: "quit" });
      } catch (_) {}
    }
    resetConnection();
    if (duelRoomEl) duelRoomEl.hidden = true;
    if (duelStatusEl) duelStatusEl.textContent = "Setting up…";
    if (duelStartBtn) duelStartBtn.disabled = true;
  }

  function copyRoomCode() {
    if (!currentRoomCode) return;
    const done = () => setStatus(`Room code ${currentRoomCode} copied.`);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(currentRoomCode).then(done).catch(() => setError("Could not copy the room code."));
    } else {
      setError("Clipboard access is not available.");
    }
  }

  elf("presence")?.addEventListener("click", openOnlinePanel);
  elf("online-close")?.addEventListener("click", closeOnlinePanel);
  elf("duel-open")?.addEventListener("click", openDuelHub);
  elf("online-party-copy")?.addEventListener("click", () => {
    if (!currentRoomCode) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(currentRoomCode)
        .then(() => setOnlineStatus(`Party code ${currentRoomCode} copied.`))
        .catch(() => setOnlineStatus("Could not copy the party code."));
    } else {
      setOnlineStatus(`Party code: ${currentRoomCode}`);
    }
  });
  elf("online-party-new")?.addEventListener("click", createNewParty);
  elf("online-join-code")?.addEventListener("click", openJoinDuel);
  elf("duel-close")?.addEventListener("click", closeDuel);
  elf("duel-create")?.addEventListener("click", hostRoom);
  elf("duel-join")?.addEventListener("click", joinRoom);
  elf("duel-copy")?.addEventListener("click", copyRoomCode);
  elf("online-save-name")?.addEventListener("click", () => setMyName(onlineNameInput?.value || ""));
  elf("online-accept")?.addEventListener("click", acceptIncomingChallenge);
  elf("online-decline")?.addEventListener("click", declineIncomingChallenge);
  duelStartBtn?.addEventListener("click", () => startHostMatch(duelQuizSelect?.value));
  duelCodeInput?.addEventListener("input", () => {
    duelCodeInput.value = duelCodeInput.value.toUpperCase().replace(/[^A-Z2-9]/g, "").slice(0, 5);
  });
  duelCodeInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") joinRoom();
  });
  onlineNameInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") setMyName(onlineNameInput.value);
  });
  duelEl?.addEventListener("click", (event) => {
    if (event.target === duelEl) closeDuel();
  });
  onlineEl?.addEventListener("click", (event) => {
    if (event.target === onlineEl) closeOnlinePanel();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (duelEl && !duelEl.hidden) closeDuel();
    else if (onlineEl && !onlineEl.hidden) closeOnlinePanel();
  });
  window.addEventListener("beforeunload", () => {
    if (connection?.open && matchActive) {
      try {
        connection.send({ type: "quit" });
      } catch (_) {}
    }
  });

  window.QuizzyOnline = {
    onLocalAnswer,
    onLocalFinish,
    leaveDuel,
    requestDuelBreak(atIndex = null) {
      if (!matchActive) return;
      if (role === "host") {
        try {
          connection?.send({ type: "ttt-start", index: atIndex });
        } catch (_) {}
        window.QuizzyApp?.beginDuelBreak("host", atIndex);
      }
    },
    sendDuelBreakMove(cell) {
      try {
        connection?.send({ type: "ttt-move", cell });
      } catch (_) {}
    },
    sendDuelBreakTimeout() {
      try {
        connection?.send({ type: "ttt-timeout" });
      } catch (_) {}
    },
    notifyDuelBreakDone() {
      try {
        connection?.send({ type: "ttt-done" });
      } catch (_) {}
    }
  };

  initPresence();
})();
