
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  Bot,
  X,
  Send,
  MessageCircle,
  Sparkles,
  User,
  RotateCcw,
  BriefcaseBusiness
} from "lucide-react";

import { portfolioData } from "../data/portfolioData";

// --------------------------------------------------
// SUGGESTED QUESTIONS
// --------------------------------------------------

const suggestions = [
  "Tell me about Kapil",
  "What are his technical skills?",
  "Explain LawGyan AI",
  "Tell me about Cloud Storage",
  "What is his role in projects?",
  "How can I contact him?"
];

// --------------------------------------------------
// TEXT UTILITIES
// --------------------------------------------------

const normalize = (text = "") =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const containsAny = (text, keywords) =>
  keywords.some(keyword => text.includes(keyword));

const getProject = (index) =>
  portfolioData.projects?.[index] || null;

const formatList = (items = []) =>
  items.filter(Boolean).join(", ");

const projectDetails = (project) => {
  if (!project) return "I couldn't find the project details.";

  return [
    `**${project.name}**`,
    "",
    project.description || "Project description is not available.",
    "",
    project.technologies?.length
      ? `Technologies: ${formatList(project.technologies)}`
      : "",
    project.github ? `GitHub: ${project.github}` : ""
  ].filter(Boolean).join("\n");
};

// --------------------------------------------------
// INTELLIGENT RESPONSE ENGINE
// --------------------------------------------------

function getResponse(question, previousContext = {}) {
  const q = normalize(question);

  const firstProject = getProject(0);
  const secondProject = getProject(1);
  const thirdProject = getProject(2);

  const context = previousContext.project;

  if (!q) {
    return "Please enter a question. I'd be happy to help you explore Kapil's portfolio.";
  }

  // Greetings

  if (
    /^(hi|hello|hey|hii|good morning|good afternoon|good evening)$/.test(q)
  ) {
    return "Hello! 👋 Welcome to Kapil's developer portfolio.\n\nI'm his virtual assistant. I can help you explore his technical background, projects, skills, education and professional experience.\n\nWhat would you like to know?";
  }

  // Thanks

  if (containsAny(q, ["thank you", "thanks", "thx"])) {
    return "You're welcome! 😊 Feel free to ask me anything else about Kapil's technical background or projects.";
  }

  // Help

  if (
    containsAny(q, ["what can you do", "help", "your features"])
  ) {
    return "I can help you explore:\n\n1. Kapil's professional introduction\n2. Technical skills and programming languages\n3. LawGyan AI project\n4. Decentralized Cloud Storage project\n5. StoreHub project\n6. Education and experience\n7. Project contributions and roles\n8. GitHub, LinkedIn and contact details\n\nAsk me anything!";
  }

  // Contact information

  if (
    containsAny(q, [
      "contact",
      "email",
      "phone",
      "reach him",
      "hire him",
      "linkedin",
      "github",
      "connect"
    ])
  ) {
    let response = "You can connect with Kapil through his professional profiles:\n\n";

    if (portfolioData.email) {
      response += `📧 Email: ${portfolioData.email}\n`;
    }

    if (portfolioData.github) {
      response += `💻 GitHub: ${portfolioData.github}\n`;
    }

    if (portfolioData.linkedin) {
      response += `🔗 LinkedIn: ${portfolioData.linkedin}\n`;
    }

    return response + "\nHe is open to suitable software development opportunities and professional collaborations.";
  }

  // Education

  if (
    containsAny(q, [
      "education",
      "degree",
      "qualification",
      "college",
      "university",
      "graduation"
    ])
  ) {
    return `Kapil has completed ${portfolioData.education || "his Computer Engineering education"}.\n\nHis academic background has helped him develop a foundation in programming, software development, databases and computer science fundamentals.`;
  }

  // Experience

  if (
    containsAny(q, [
      "experience",
      "internship",
      "professional background",
      "work experience",
      "fresher",
      "industry experience"
    ])
  ) {
    return "Kapil is an entry-level Computer Engineering professional with practical development experience gained through academic and personal projects.\n\nHis project work includes full-stack development, REST APIs, database integration, AI-powered applications and decentralized storage systems.\n\nHe is looking to apply these skills in a software development role.";
  }

  // Interests

  if (
    containsAny(q, [
      "interest",
      "passion",
      "interested",
      "career goal",
      "career objective"
    ])
  ) {
    return `Kapil's interests include ${formatList(portfolioData.interests)}.\n\nHe is particularly interested in software development and building practical applications.`;
  }

  // Technical skills

  if (
    containsAny(q, [
      "skill",
      "technology",
      "technologies",
      "tech stack",
      "programming language",
      "framework",
      "database",
      "tools",
      "technical knowledge",
      "what does he know",
      "what can he use"
    ])
  ) {
    const skills = portfolioData.skills || [];

    return `Kapil has experience working with the following technologies:\n\n💻 Technical Skills\n${formatList(skills)}\n\nHis primary area of interest is full-stack software development, with additional exposure to AI-based applications and database systems.`;
  }

  // Specific programming languages

  if (
    containsAny(q, [
      "python",
      "java",
      "javascript",
      "c++",
      "programming language",
      "coding language"
    ])
  ) {
    return `Kapil has worked with programming languages and development technologies including ${formatList(portfolioData.skills)}.\n\nHis project experience allows him to apply programming concepts to practical application development.`;
  }

  // Project list

  if (
    containsAny(q, [
      "all projects",
      "projects",
      "project list",
      "show projects",
      "portfolio projects",
      "built",
      "developed"
    ])
  ) {
    if (!portfolioData.projects?.length) {
      return "Project information is currently unavailable.";
    }

    return "Here are Kapil's featured development projects:\n\n" +
      portfolioData.projects.map((project, index) =>
        `${index + 1}. ${project.name}\n${project.description}`
      ).join("\n\n");
  }

  // LawGyan AI

  if (
    containsAny(q, [
      "lawgyan",
      "law gyan",
      "legal chatbot",
      "legal assistant",
      "legal ai",
      "indian law"
    ])
  ) {
    return projectDetails(firstProject);
  }

  // Decentralized Cloud Storage

  if (
    containsAny(q, [
      "cloud",
      "decentralized",
      "ipfs",
      "blockchain storage",
      "cloud storage",
      "file storage",
      "decentralized storage"
    ])
  ) {
    return projectDetails(secondProject);
  }

  // StoreHub

  if (
    containsAny(q, [
      "storehub",
      "store hub",
      "inventory",
      "store management",
      "stock management"
    ])
  ) {
    return projectDetails(thirdProject);
  }

  // Project roles and contributions

  if (
    containsAny(q, [
      "role",
      "contribution",
      "responsibility",
      "what did he do",
      "his work",
      "worked on",
      "involvement"
    ])
  ) {
    if (context) {
      return `Kapil's contribution to ${context.name} can be understood through the project's development work, including implementation, integration and testing of its features.\n\nFor an exact breakdown of his individual responsibilities, please refer to the project's documentation.`;
    }

    return "Kapil has worked on the development of his portfolio projects, including:\n\n1. LawGyan AI – An AI-powered legal assistance chatbot.\n2. Decentralized Cloud Storage – A file storage application using IPFS and blockchain.\n3. StoreHub – A store management application.\n\nWhich project would you like to know more about?";
  }

  // Project technologies

  if (
    containsAny(q, [
      "project technology",
      "technologies used",
      "which technology",
      "tech stack of",
      "built using",
      "developed using"
    ])
  ) {
    if (context) {
      return `${context.name} uses the following technologies:\n\n${formatList(context.technologies)}.`;
    }

    return "Which project are you asking about: LawGyan AI, Decentralized Cloud Storage or StoreHub?";
  }

  // Project explanation

  if (
    containsAny(q, [
      "explain project",
      "how does it work",
      "project explanation",
      "project objective",
      "purpose of project",
      "why this project"
    ])
  ) {
    if (context) {
      return `${context.name}\n\n${context.description}\n\nThis project demonstrates Kapil's practical application of software development concepts.`;
    }

    return "I can explain any of Kapil's projects in detail. Please mention LawGyan AI, Cloud Storage or StoreHub.";
  }

  // Previous project follow-up

  if (
    containsAny(q, [
      "that project",
      "this project",
      "its features",
      "its technology",
      "tell me more",
      "more details",
      "explain more"
    ]) &&
    context
  ) {
    return projectDetails(context);
  }

  // Resume

  if (
    containsAny(q, ["resume", "cv", "curriculum vitae"])
  ) {
    return "You can explore Kapil's technical background, skills and projects through this portfolio. For professional details, you can also connect with him through LinkedIn.";
  }

  // About Kapil

  if (
    containsAny(q, [
      "about",
      "who is",
      "introduce",
      "introduction",
      "tell me about kapil",
      "profile"
    ])
  ) {
    return `${portfolioData.introduction}\n\nEducation: ${portfolioData.education}.`;
  }

  // Default response

  return "I'm Kapil's portfolio assistant. I couldn't find an exact match for that question.\n\nYou can ask me about:\n\n• Kapil's introduction and education\n• Technical skills and technologies\n• LawGyan AI\n• Decentralized Cloud Storage\n• StoreHub\n• Project roles and contributions\n• Experience and contact information\n\nTry asking a more specific question!";
}

// --------------------------------------------------
// MAIN CHATBOT COMPONENT
// --------------------------------------------------

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! 👋 Welcome to Kapil's portfolio.\n\nI'm his virtual assistant. I can help you explore his skills, projects, education and development experience.\n\nWhat would you like to know?"
    }
  ]);

  const [lastProject, setLastProject] = useState(null);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto scroll

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, typing, open]);

  // Detect project context

  const detectProject = (question) => {
    const q = normalize(question);

    if (containsAny(q, ["lawgyan", "law gyan", "legal chatbot"])) {
      return getProject(0);
    }

    if (containsAny(q, ["cloud", "ipfs", "decentralized", "blockchain storage"])) {
      return getProject(1);
    }

    if (containsAny(q, ["storehub", "store hub", "inventory"])) {
      return getProject(2);
    }

    return null;
  };

  // Send message

  const sendMessage = (value = input) => {
    const question = value.trim();

    if (!question || typing) return;

    const detectedProject = detectProject(question);

    const context = detectedProject
      ? { project: detectedProject }
      : { project: lastProject };

    if (detectedProject) {
      setLastProject(detectedProject);
    }

    setMessages(previous => [
      ...previous,
      {
        role: "user",
        text: question
      }
    ]);

    setInput("");
    setTyping(true);

    setTimeout(() => {
      const answer = getResponse(question, context);

      setMessages(previous => [
        ...previous,
        {
          role: "bot",
          text: answer
        }
      ]);

      setTyping(false);
    }, 500);
  };

  // Reset conversation

  const resetChat = () => {
    setMessages([
      {
        role: "bot",
        text: "Hello again! 👋 I'm ready to help you explore Kapil's portfolio. What would you like to know?"
      }
    ]);

    setLastProject(null);
    setInput("");
    setTyping(false);
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <>
      {/* Floating Chat Button */}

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
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-5
            z-[90] w-[calc(100%-40px)] max-w-[390px]
            h-[520px] max-h-[75dvh]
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
                    {" "}Online · Ready to help
                  </p>
                </div>

              </div>

              <button
                onClick={resetChat}
                aria-label="Reset conversation"
                className="p-2 hover:bg-white/10 rounded-lg transition"
              >
                <RotateCcw size={16} />
              </button>

            </div>

            {/* Messages */}

            <div className="flex-1 overflow-y-auto
            p-4 space-y-4 chatbot-scroll">

              {messages.map((message, index) => (

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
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
                        : "bg-white/[0.06] text-white/85 rounded-bl-none"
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

                </motion.div>

              ))}

              {/* Typing Indicator */}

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

            {/* Suggestions */}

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
                      hover:bg-violet-500/15 transition"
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
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask me about Kapil..."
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
                disabled:opacity-40 transition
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
