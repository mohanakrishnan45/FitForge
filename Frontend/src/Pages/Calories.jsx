
import { useState, useRef, useEffect } from "react";

function Calories() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatBodyRef = useRef(null);

  const suggestions = [
    "Calculate my daily calories",
    "Suggest foods for weight loss",
    "High protein foods",
    "Give me a muscle gain diet"
  ];

  // SEND MESSAGE
  const handleSend = async (textToSend = message, isRetry = false) => {
    if (!textToSend.trim() || loading) return;

    const userMessage = textToSend.trim();

    if (!isRetry) {
      setMessages((prev) => [
        ...prev,
        { role: "user", text: userMessage }
      ]);
    }

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply
        }
      ]);

    } catch (error) {
      console.error("API Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "FitForge AI is temporarily unavailable. Please try again.",
          failed: true,
          retryMessage: userMessage
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  // RETRY FAILED MESSAGE
  const handleRetry = (failedMessage, failedIndex) => {
    setMessages((prev) =>
      prev.filter((_, index) => index !== failedIndex)
    );

    handleSend(failedMessage, true);
  };

  // ENTER TO SEND
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // AUTO SCROLL
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop =
        chatBodyRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // CLEAR CHAT
  const handleClearChat = () => {
    setMessages([]);
    setMessage("");
  };

  return (
    <div className="calories-page">
      <div className="chat-container">

        {/* HEADER */}
        <div className="chat-header">
          <div className="ai-logo">F</div>

          <div className="ai-info">
            <h2>FitForge AI</h2>
            <p>
              <span className="online-dot"></span>
              Nutrition Assistant
            </p>
          </div>

          {messages.length > 0 && (
            <button
              className="clear-chat-btn"
              onClick={handleClearChat}
              disabled={loading}
            >
              Clear Chat
            </button>
          )}
        </div>

        {/* CHAT BODY */}
        <div className="chat-body" ref={chatBodyRef}>

          {/* WELCOME */}
          {messages.length === 0 && (
            <>
              <div className="welcome-section">
                <div className="welcome-icon">✦</div>

                <h1>Hey, I'm FitForge AI</h1>

                <p>
                  Your personal nutrition assistant. Ask me about calories,
                  healthy foods, protein, weight loss or muscle gain.
                </p>
              </div>

              {/* SUGGESTIONS */}
              <div className="suggestion-container">
                {suggestions.map((item, index) => (
                  <button
                    className="suggestion-btn"
                    key={index}
                    onClick={() => setMessage(item)}
                  >
                    {item}
                    <span>↗</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* MESSAGES */}
          {messages.length > 0 && (
            <div className="messages-container">
              {messages.map((msg, index) => (
                <div
                  className={`message-row ${msg.role}`}
                  key={index}
                >
                  {msg.role === "assistant" && (
                    <div className="message-avatar">F</div>
                  )}

                  <div className="message-bubble">
                    <div className="message-text">
                      {msg.text}
                    </div>

                    {/* RETRY BUTTON */}
                    {msg.failed && (
                      <button
                        className="retry-btn"
                        onClick={() =>
                          handleRetry(msg.retryMessage, index)
                        }
                        disabled={loading}
                      >
                        ↻ Retry
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* LOADING ANIMATION */}
              {loading && (
                <div className="message-row assistant">
                  <div className="message-avatar">F</div>

                  <div className="message-bubble typing">
                    <span className="typing-text">FitForge AI is thinking</span>

                    <div className="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* INPUT */}
        <div className="chat-input-area">
          <div className="chat-input-box">
            <textarea
              placeholder="Ask anything about nutrition..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              rows="1"
              disabled={loading}
            />

            <button
              className="send-btn"
              onClick={() => handleSend()}
              disabled={!message.trim() || loading}
            >
              ↑
            </button>
          </div>

          <p className="chat-disclaimer">
            FitForge AI can make mistakes. Check important nutrition information.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Calories;
