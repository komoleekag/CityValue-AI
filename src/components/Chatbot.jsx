import { useState, useRef, useEffect } from "react";

export default function Chatbot({ resultData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi there! I'm your True Cost AI Assistant. I operate completely locally in your browser!" },
    { sender: "ai", type: "poll", text: "Quick Poll: What is currently your biggest financial pain point?", options: ["Housing / Rent", "Daily Commute", "Food & Lifestyle"], answered: false }
  ]);
  const [input, setInput] = useState("");
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setInput("");

    // Simulate AI thinking delay
    setTimeout(() => {
      const response = generateChatResponse(userMsg.toLowerCase(), resultData);
      setMessages(prev => [...prev, { sender: "ai", text: response }]);
    }, 600);
  };

  const handlePollClick = (index, option) => {
    setMessages(prev => {
      const newM = [...prev];
      newM[index] = { ...newM[index], answered: true, text: newM[index].text + ` (You voted: ${option})` };
      return newM;
    });

    setMessages(prev => [...prev, { sender: "user", text: `I struggle mostly with ${option}.` }]);
    
    // Simulate AI answer to poll
    setTimeout(() => {
      const response = generateChatResponse(option.toLowerCase(), resultData);
      setMessages(prev => [...prev, { sender: "ai", text: response }]);
    }, 600);
  };

  const generateChatResponse = (msg, data) => {
    if (!data || !data.costs) {
      return "Please select a city and enter your salary in the main dashboard first so I can analyze your specific situation!";
    }

    const { cityName, rent, commuteDailyHr, savingsPct, hourlyRate } = data.costs;
    
    if (msg.includes("rent") || msg.includes("house") || msg.includes("apartment")) {
      return `In ${cityName}, your rent is currently eating up ${data.costs.rentRatio}% of your income. ${data.costs.rentRatio > 30 ? "This is quite high! I strongly recommend looking for flatmates or downgrading to a mid-city area to stay under the 30% rule." : "You're doing great keeping this under the 30% benchmark! Keep it up."}`;
    }
    
    if (msg.includes("commute") || msg.includes("travel") || msg.includes("time") || msg.includes("traffic")) {
      const timeCost = Math.round((commuteDailyHr * 22) * hourlyRate);
      return `Your daily commute of ${commuteDailyHr} hours is silently costing you roughly ₹${timeCost.toLocaleString('en-IN')} a month in lost time opportunity! If you can find a place closer to work for less than this amount, you're actually mathematically saving money by paying more rent.`;
    }
    
    if (msg.includes("save") || msg.includes("savings") || msg.includes("invest")) {
      return `You are currently positioned to save ${savingsPct}% of your income. ${savingsPct < 20 ? "You should aim to increase this to at least 20% to build an emergency fund safely." : "This is a fantastic savings rate. You should consider investing the surplus into index funds or fixed deposits."}`;
    }
    
    if (msg.includes("food") || msg.includes("eat") || msg.includes("lifestyle")) {
      return `Your lifestyle choice significantly impacts your budget. Remember that Numbeo data indicates dining out in ${cityName} can inflate your monthly food budget by almost 60% compared to home cooking.`;
    }
    
    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! How can I help you optimize your finances today?";
    }

    return `That's a great question about living in ${cityName}! Based on your current ₹${data.costs.salary} income, I recommend monitoring your discretionary spending. Is there a specific area like 'rent', 'commute', or 'savings' you want me to deep dive into?`;
  };

  return (
    <>
      <div 
        className={`chat-btn ${isOpen ? "hide" : "fade-in"}`} 
        onClick={() => setIsOpen(true)}
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
          boxShadow: "0 10px 25px rgba(139, 92, 246, 0.4)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          zIndex: 1000,
          fontSize: "28px",
          transition: "transform 0.3s ease"
        }}
      >
        🤖
      </div>

      <div 
        className={`chatbot-window glass-card ${isOpen ? "show" : "hide"}`}
        style={{
          position: "fixed",
          bottom: isOpen ? "2rem" : "-100%",
          right: "2rem",
          width: "350px",
          height: "500px",
          zIndex: 1001,
          display: "flex",
          flexDirection: "column",
          transition: "bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          padding: 0,
          overflow: "hidden"
        }}
      >
        <div style={{
          padding: "1rem",
          background: "rgba(255, 255, 255, 0.05)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "20px" }}>🤖</span>
            <div>
              <div style={{ fontSize: "14px", fontWeight: "bold", color: "white" }}>Finance AI</div>
              <div style={{ fontSize: "11px", color: "var(--success)" }}>● Online</div>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "20px" }}
          >
            ×
          </button>
        </div>

        <div style={{
          flex: 1,
          padding: "1rem",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          background: "rgba(0,0,0,0.2)"
        }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              maxWidth: msg.type === "poll" ? "90%" : "80%",
              background: msg.sender === "user" ? "var(--accent-primary)" : "rgba(255,255,255,0.08)",
              padding: "10px 14px",
              borderRadius: "16px",
              borderBottomRightRadius: msg.sender === "user" ? "4px" : "16px",
              borderBottomLeftRadius: msg.sender === "ai" ? "4px" : "16px",
              fontSize: "13px",
              lineHeight: "1.5",
              color: "white"
            }}>
              {msg.text}
              
              {msg.type === "poll" && !msg.answered && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
                  {msg.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePollClick(i, opt)}
                      style={{
                        background: "rgba(139, 92, 246, 0.2)",
                        border: "1px solid rgba(139, 92, 246, 0.4)",
                        color: "#c4b5fd",
                        padding: "8px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "12px",
                        textAlign: "left",
                        transition: "all 0.2s"
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={endOfMessagesRef} />
        </div>

        <form onSubmit={handleSend} style={{
          padding: "1rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          display: "flex",
          gap: "8px"
        }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your costs..."
            style={{
              flex: 1,
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "20px",
              padding: "10px 16px",
              color: "white",
              fontSize: "13px"
            }}
          />
          <button type="submit" style={{
            background: "var(--accent-primary)",
            border: "none",
            borderRadius: "50%",
            width: "38px",
            height: "38px",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 2L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
