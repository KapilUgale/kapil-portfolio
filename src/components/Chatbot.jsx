
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  X,
  Send,
  MessageCircle,
  Sparkles,
  User,
  RotateCcw
} from "lucide-react";

import { portfolioData } from "../data/portfolioData";

const suggestions = [
  "Tell me about Kapil",
  "What are his skills?",
  "Show me his projects",
  "How can I contact him?"
];

function getResponse(question) {
  const q = question.toLowerCase();

  if (
    q.includes("hello") ||
    q.includes("hi") ||
    q.includes("hey")
  ) {
    return "Hello! 👋 Welcome to Kapil's portfolio. I'm his virtual portfolio assistant. What would you like to know?";
  }

  if (
    q.includes("who") ||
    q.includes("about") ||
    q.includes("kapil")
  ) {
    return `${portfolioData.introduction} He is a ${portfolioData.education}.`;
  }

  if (
    q.includes("skill") ||
    q.includes("technology") ||
    q.includes("know") ||
    q.includes("language")
  ) {
    return `Kapil works with several technologies, including:\n\n${portfolioData.skills.join(", ")}.\n\nHis main interests include full-stack development and AI.`;
  }

  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("built")
  ) {
    return "Here are Kapil's featured projects:\n\n" +
      portfolioData.projects.map(
        (project, index) =>
          `${index + 1}. ${project.name}\n${project.description}`
      ).join("\n\n");
  }

  if (q.includes("lawgyan") || q.includes("legal")) {
    const project = portfolioData.projects[0];
    return `${project.name}\n\n${project.description}\n\nTechnologies: ${project.technologies.join(", ")}.\n\nGitHub: ${project.github}`;
  }

  if (
    q.includes("cloud") ||
    q.includes("storage") ||
    q.includes("blockchain") ||
    q.includes("ipfs")
  ) {
    const project = portfolioData.projects[1];
    return `${project.name}\n\n${project.description}\n\nTechnologies: ${project.technologies.join(", ")}.\n\nGitHub: ${project.github}`;
  }

  if (
    q.includes("storehub") ||
    q.includes("store") ||
    q.includes("inventory")
  ) {
    const project = portfolioData.projects[2];
    return `${project.name}\n\n${project.description}\n\nTechnologies: ${project.technologies.join(", ")}.\n\nGitHub: ${project.github}`;
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("hire")
  ) {
    return `You can contact Kapil through:\n\nEmail: ${portfolioData.email}\nGitHub: ${portfolioData.github}\nLinkedIn: ${portfolioData.linkedin}\n\nHe is open to opportunities and collaborations.`;
  }

  if (
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("college")
  ) {
    return `Kapil is a ${portfolioData.education}.`;
  }

  if (
    q.includes("experience") ||
    q.includes("internship")
  ) {
    return "Kapil has gained practical experience through academic, personal and internship projects, including web applications, backend systems, databases and AI-powered solutions. See the Experience section for more details.";
  }

  if (
    q.includes("interest") ||
    q.includes("passion")
  ) {
    return `Kapil's interests include: ${portfolioData.interests.join(", ")}.`;
  }

  if (q.includes("github")) {
    return `Explore Kapil's source code and projects here:\n${portfolioData.github}`;
  }

  if (q.includes("linkedin")) {
    return `Connect professionally with Kapil here:\n${portfolioData.linkedin}`;
  }

  return "I'm Kapil's portfolio assistant. I can help you explore his background, skills, projects, education and contact information. Try asking about LawGyan, Cloud Storage or StoreHub!";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hey there! 👋 I'm Kapil's virtual assistant. Ask me anything about his skills, projects or experience!"
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, typing, open]);

  const sendMessage = (value = input) => {
    const question = value.trim();

    if (!question || typing) return;

    setMessages(previous => [
      ...previous,
      { role: "user", text: question }
    ]);

    setInput("");
    setTyping(true);

    setTimeout(() => {
      const answer = getResponse(question);

      setMessages(previous => [
        ...previous,
        { role: "bot", text: answer }
      ]);

      setTyping(false);
    }, 650);
  };

  const resetChat = () => {
    setMessages([
      {
        role: "bot",
        text: "Hello again! 👋 What would you like to know about Kapil?"
      }
    ]);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Open portfolio chatbot"
        className="fixed bottom-6 right-20 z-[90]
        w-14 h-14 rounded-2xl
        bg-gradient-to-br from-violet-600 to-blue-600
        text-white shadow-xl shadow-violet-500/30
        flex items-center justify-center"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}

        {!open && (
          <span className="absolute -top-1 -right-1
          w-3 h-3 bg-emerald-400 rounded-full
          border-2 border-[#0d0b16]" />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            className="fixed bottom-24 right-5
            z-[90] w-[calc(100%-40px)] max-w-[390px]
            h-[520px] max-h-[70dvh]
            rounded-2xl overflow-hidden glass
            shadow-2xl shadow-black/50
            flex flex-col"
          >
            {/* Header */}

            <div className="p-4 bg-gradient-to-r
              from-violet-700 to-blue-700
              flex items-center justify-between">

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl
                  bg-white/15 flex items-center justify-center">
                  <Bot size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold">
                    Portfolio Assistant
                  </h3>

                  <p className="text-[10px] text-white/65">
                    <span className="text-emerald-300">●</span>
                    {" "}Online · Ask me anything
                  </p>
                </div>
              </div>

              <button
                onClick={resetChat}
                aria-label="Reset conversation"
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <RotateCcw size={16} />
              </button>
            </div>

            {/* Messages */}

            <div className="flex-1 overflow-y-auto
              p-4 space-y-4 chatbot-scroll">

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-2 ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {message.role === "bot" && (
                    <div className="w-8 h-8 shrink-0
                      rounded-lg bg-violet-500/20
                      flex items-center justify-center
                      text-violet-300">
                      <Bot size={17} />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] p-3 rounded-xl
                    text-xs leading-6 whitespace-pre-wrap
                    break-words ${
                      message.role === "user"
                        ? "bg-violet-600 text-white rounded-br-none"
                        : "bg-white/[0.06] text-white/80 rounded-bl-none"
                    }`}
                  >
                    {message.text.split(/(https?:\/\/[^\s]+)/g).map(
                      (part, i) =>
                        /^https?:\/\//.test(part) ? (
                          <a
                            key={i}
                            href={part}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-violet-300 underline break-all"
                          >
                            {part}
                          </a>
                        ) : part
                    )}
                  </div>

                  {message.role === "user" && (
                    <div className="w-8 h-8 shrink-0
                      rounded-lg bg-blue-500/20
                      flex items-center justify-center">
                      <User size={16} />
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="flex gap-2 items-center">
                  <div className="w-8 h-8 rounded-lg
                    bg-violet-500/20 flex items-center justify-center">
                    <Bot size={17} />
                  </div>

                  <div className="bg-white/[0.06]
                    rounded-xl px-4 py-3 text-violet-300">
                    <Sparkles size={16} className="animate-pulse" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Suggested questions */}

            {messages.length === 1 && (
              <div className="px-3 pb-3">
                <p className="text-[10px] text-white/35 mb-2">
                  SUGGESTED QUESTIONS
                </p>

                <div className="flex flex-wrap gap-2">
                  {suggestions.map(item => (
                    <button
                      key={item}
                      onClick={() => sendMessage(item)}
                      className="text-[10px] rounded-full
                      border border-violet-400/20
                      px-3 py-2 text-violet-200
                      hover:bg-violet-500/15"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}

            <form
              onSubmit={e => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-white/10
              flex gap-2"
            >
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about Kapil..."
                aria-label="Chat message"
                className="flex-1 min-w-0 rounded-xl
                bg-white/[0.06] border border-white/10
                px-4 py-3 text-xs text-white
                outline-none focus:border-violet-400/50"
              />

              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="w-11 rounded-xl
                bg-violet-600 hover:bg-violet-500
                disabled:opacity-40
                flex items-center justify-center"
              >
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
