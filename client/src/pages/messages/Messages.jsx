import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import Avatar from "../../components/common/Avatar";

const conversations = [
  {
    id: 1,
    name: "Sarah Ahmed",
    role: "React Developer",
    lastMessage: "Thanks for the update! When can we start?",
    time: "2m ago",
    unread: 2,
  },
  {
    id: 2,
    name: "Usman Tariq",
    role: "ML Engineer",
    lastMessage: "I've submitted my portfolio for review.",
    time: "1h ago",
    unread: 0,
  },
  {
    id: 3,
    name: "Fatima Khan",
    role: "UI/UX Designer",
    lastMessage: "Looking forward to the interview!",
    time: "3h ago",
    unread: 1,
  },
  {
    id: 4,
    name: "Bilal Hassan",
    role: "DevOps Engineer",
    lastMessage: "Thanks, I'll get back to you soon.",
    time: "1d ago",
    unread: 0,
  },
];

const Messages = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Messages</h1>
        <p className="text-slate-500 mt-1">
          Communicate with candidates and recruiters
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
        {/* Chat List */}
        <div className="glass-card p-3 overflow-y-auto">
          <div className="space-y-1">
            {conversations.map((conv, index) => (
              <motion.div
                key={conv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer 
                            transition-all duration-300
                            ${
                              index === 0
                                ? "bg-primary-50 border border-primary-200"
                                : "hover:bg-slate-50"
                            }`}
              >
                <Avatar name={conv.name} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-800 text-sm truncate">
                      {conv.name}
                    </h3>
                    <span className="text-xs text-slate-400">
                      {conv.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {conv.lastMessage}
                  </p>
                </div>
                {conv.unread > 0 && (
                  <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                    {conv.unread}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2 glass-card flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200 flex items-center gap-3">
            <Avatar name={conversations[0].name} size="md" />
            <div>
              <h3 className="font-semibold text-slate-800">
                {conversations[0].name}
              </h3>
              <p className="text-xs text-slate-500">
                {conversations[0].role}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            <div className="flex gap-2">
              <Avatar name={conversations[0].name} size="sm" />
              <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-2 max-w-xs">
                <p className="text-sm text-slate-700">
                  Hi! I'm interested in the React Developer position.
                </p>
                <p className="text-xs text-slate-400 mt-1">10:30 AM</p>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl rounded-tr-sm px-4 py-2 max-w-xs">
                <p className="text-sm text-white">
                  Great! Your profile looks strong. Let's schedule a call.
                </p>
                <p className="text-xs text-primary-100 mt-1">10:32 AM</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Avatar name={conversations[0].name} size="sm" />
              <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-2 max-w-xs">
                <p className="text-sm text-slate-700">
                  Thanks for the update! When can we start?
                </p>
                <p className="text-xs text-slate-400 mt-1">10:35 AM</p>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 border-2 border-transparent focus:bg-white focus:border-primary-300 outline-none text-sm transition-all"
              />
              <button className="p-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-glow transition-all">
                <FiSend className="text-lg" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;