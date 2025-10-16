import { useState, useRef, useEffect } from "react";
import { sendChat } from "../../services/api";
import { marked } from "marked";

// Helper to persist and load all chat sessions for the current user
function getSessionsKey() {
  const email = localStorage.getItem("email") || "guest";
  return `career_chatbot_sessions_${email}`;
}

// Load all chat sessions from localStorage
function loadSessions() {
  try {
    return JSON.parse(localStorage.getItem(getSessionsKey())) || [];
  } catch {
    return [];
  }
}

// Save all chat sessions to localStorage
function saveSessions(sessions) {
  localStorage.setItem(getSessionsKey(), JSON.stringify(sessions));
}

// Generate a simple unique id
function genId() {
  return Date.now().toString() + Math.random().toString(36).slice(2, 8);
}

export default function Chatbot() {
  // All chat sessions: [{id, title, messages: [{sender, message}], createdAt}]
  const [sessions, setSessions] = useState(loadSessions());
  // Current session id
  const [currentId, setCurrentId] = useState(
    sessions.length > 0 ? sessions[sessions.length - 1].id : null
  );
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const chatRef = useRef(null);

  // Get current session object
  const currentSession = sessions.find((s) => s.id === currentId);

  // Save sessions to localStorage whenever they change
  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [currentSession, showHistory]);

  // Start a new chat session
  const handleNewChat = () => {
    const newSession = {
      id: genId(),
      title: "New Chat",
      messages: [],
      createdAt: new Date().toISOString(),
    };
    setSessions([...sessions, newSession]);
    setCurrentId(newSession.id);
  };

  // Send a message in the current session
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !currentSession) return;

    const msg = input.trim();
    setLoading(true);

    // Add this line to clear input immediately
    setInput(""); 

    // Add user message
    const updatedSessions = sessions.map((s) =>
      s.id === currentId
        ? {
            ...s,
            messages: [...s.messages, { sender: "You", message: msg }],
            title: s.messages.length === 0 ? msg.slice(0, 30) : s.title, // Use first message as title
          }
        : s
    );
    setSessions(updatedSessions);

    // Check for date/time queries
    const currentInput = msg.toLowerCase();
    if (
      currentInput.includes("date") ||
      currentInput.includes("today") ||
      currentInput.includes("time")
    ) {
      const now = new Date();
      let answer = "";
      if (currentInput.includes("time")) {
        answer = now.toLocaleTimeString();
      } else {
        answer = now.toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      }
      setSessions((sessions) =>
        sessions.map((s) =>
          s.id === currentId
            ? {
                ...s,
                messages: [...s.messages, { sender: "AI", message: answer }],
              }
            : s
        )
      );
      setInput("");
      setLoading(false);
      return;
    }

    try {
      const userEmail = localStorage.getItem("email") || "unknown";
      const res = await sendChat(msg, userEmail);
      setSessions((sessions) =>
        sessions.map((s) =>
          s.id === currentId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  { sender: "AI", message: res.data.answer },
                ],
              }
            : s
        )
      );
    } catch (err) {
      setSessions((sessions) =>
        sessions.map((s) =>
          s.id === currentId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  {
                    sender: "AI",
                    message:
                      "Error: Could not get response. Please try again.",
                  },
                ],
              }
            : s
        )
      );
    } finally {
      setLoading(false);
    }
    setInput("");
  };

  // Render AI messages as Markdown
  const renderMessage = (item) => {
    if (item.sender === "AI") {
      const msg = Array.isArray(item.message)
        ? item.message.join("\n")
        : String(item.message || "");
      return (
        <div
          dangerouslySetInnerHTML={{
            __html: marked.parse(msg),
          }}
        />
      );
    }
    return <span>{item.message}</span>;
  };

  // Render chat history modal (list of sessions)
  const renderHistoryModal = () => (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.45)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={() => setShowHistory(false)}
    >
      <div
        style={{
          background: "#23272f",
          borderRadius: 12,
          padding: 24,
          minWidth: 320,
          maxWidth: 400,
          maxHeight: "60vh",
          overflowY: "auto",
          boxShadow: "0 2px 24px #00000055",
          color: "#fff",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          style={{
            position: "absolute",
            top: 10,
            right: 16,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 22,
            cursor: "pointer",
          }}
          onClick={() => setShowHistory(false)}
          aria-label="Close"
        >
          ✕
        </button>
        <h3 style={{ marginTop: 0, color: "#00bcd4" }}>Chats</h3>
        {sessions.length === 0 ? (
          <div style={{ color: "#b0bec5", textAlign: "center" }}>
            No chats yet.
          </div>
        ) : (
          <div>
            {sessions.map((s, idx) => (
              <div
                key={s.id}
                style={{
                  marginBottom: 6,
                  padding: "4px 8px",
                  borderRadius: 5,
                  background: s.id === currentId ? "#1a3f5c" : "#333333",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: s.id === currentId ? 600 : 400,
                  display: "flex",
                  alignItems: "center",
                  minHeight: 28,
                  fontSize: 14,
                  transition: "background 0.15s",
                }}
                onClick={() => {
                  setCurrentId(s.id);
                  setShowHistory(false);
                }}
              >
                <span
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: 90,
                    flex: 1,
                  }}
                  title={s.title || "New Chat"}
                >
                  {s.title || "New Chat"}
                </span>
                {s.messages.length > 0 && (
                  <span
                    style={{
                      color: "#b0bec5",
                      fontSize: 11,
                      marginLeft: 8,
                      minWidth: 60,
                      textAlign: "right",
                    }}
                  >
                    {new Date(s.createdAt).toLocaleDateString()}
                  </span>
                )}
                {/* Delete chat button */}
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "#fff",
                    fontSize: 18,
                    marginLeft: "auto",
                    cursor: "pointer",
                    padding: 0,
                    lineHeight: 1,
                    height: 24,
                    width: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Delete chat"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSessions(
                      sessions.filter((sess) => sess.id !== s.id)
                    );
                    if (currentId === s.id && sessions.length > 1) {
                      const other = sessions.find((sess) => sess.id !== s.id);
                      setCurrentId(other.id);
                    } else if (sessions.length === 1) {
                      setCurrentId(null);
                    }
                  }}
                >
                  ⋮
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // If no session exists, create one on mount
  useEffect(() => {
    if (!currentId && sessions.length === 0) {
      handleNewChat();
    }
    // eslint-disable-next-line
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "810px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Chatbot Navbar */}
      <div
        style={{
          width: "100%",
          background: "#23272f",
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          minHeight: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          boxSizing: "border-box",
          borderBottom: "1px solid #222",
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 18, color: "#00bcd4" }}>
          AI Career Chatbot
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          {/* New Chat (Plus) Icon */}
          <button
            onClick={handleNewChat}
            style={{
              background: "none",
              border: "none",
              fontSize: 22,
              color: "#00bcd4",
              cursor: "pointer",
              padding: 8,
              display: "flex",
              alignItems: "center",
            }}
            title="Start new chat"
            aria-label="Start new chat"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00bcd4"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          {/* History (Clock Arrow) Icon */}
          <button
            onClick={() => setShowHistory(true)}
            style={{
              background: "none",
              border: "none",
              fontSize: 22,
              color: "#00bcd4",
              cursor: "pointer",
              padding: 8,
              display: "flex",
              alignItems: "center",
            }}
            title="Show chat history"
            aria-label="Show chat history"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00bcd4"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </button>
        </div>
      </div>
      {/* Chat message area */}
      <div
        ref={chatRef}
        style={{
          height: "335px",
          overflowY: "auto",
          background: "#000000ff",
          marginBottom: "15px",
          padding: "12px",
          borderRadius: "0 0 8px 8px", // bottom corners only
          border: "1px solid #444",
          borderTop: "none", // don't double border with navbar
          color: "#ffffff",
        }}
      >
        {!currentSession || currentSession.messages.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              color: "#cccccc",
              marginTop: "120px",
            }}
          >
            Ask me anything about career guidance!
          </div>
        ) : (
          currentSession.messages.map((item, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: "8px",
                padding: "7px 12px",
                borderRadius: "6px",
                backgroundColor:
                  item.sender === "You" ? "#1a3f5c" : "#333333",
                color: "#ffffff",
                wordBreak: "break-word",
                fontWeight: item.sender === "You" ? 600 : 400,
                fontSize: 15,
                display: "flex",
                alignItems: "center",
                minHeight: 32,
                maxWidth: "100%",
              }}
            >
              <span style={{ marginRight: 8, color: "#b0bec5", minWidth: 36 }}>
                {item.sender === "You" ? "You:" : "AI:"}
              </span>
              <span style={{ flex: 1 }}>{renderMessage(item)}</span>
            </div>
          ))
        )}
      </div>
      {/* Chat input area */}
      <form
        onSubmit={handleSend}
        style={{
          width: "100%",
          marginTop: 0,
          background: "none",
          border: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            background: "#292b2f",
            borderRadius: "24px",
            boxShadow: "0 2px 8px #00000022",
            border: "none",
            display: "flex",
            alignItems: "center",
            height: "48px",
            padding: "0 8px 0 8px", // add horizontal padding for spacing
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a career question..."
            style={{
              flex: 1,
              padding: "12px 12px 12px 18px", // vertical padding for centering
              borderRadius: "24px",
              border: "none",
              background: "transparent",
              color: "#fff",
              fontSize: 17,
              boxSizing: "border-box",
              outline: "none",
              height: "100%",
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading && input.trim()) {
                handleSend(e);
              }
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            style={{
              background: "none",
              border: "none",
              borderRadius: "50%",
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "none",
              cursor: input.trim() ? "pointer" : "not-allowed",
              opacity: input.trim() ? 1 : 0.7,
              color: "#fff",
              padding: 0,
              outline: "none",
              marginLeft: 4,
              marginTop: "-2.5px", // <-- Move button slightly up
            }}
            aria-label="Send"
            tabIndex={0}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                display: "block",
              }}
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </form>
      {showHistory && renderHistoryModal()}
    </div>
  );
}
