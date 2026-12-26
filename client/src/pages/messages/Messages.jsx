import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

const getId = (person) => String(person?._id || person?.id || "");

const Messages = () => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [content, setContent] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([apiRequest("/api/users/contacts"), apiRequest("/api/messages")])
      .then(([{ users }, { messages: results }]) => {
        if (!active) return;
        setContacts(users);
        setMessages(results);
        setSelectedId((current) => current || getId(users[0]));
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshKey]);

  const selectedContact = contacts.find((contact) => getId(contact) === selectedId);
  const conversation = useMemo(
    () =>
      messages
        .filter(
          (message) =>
            getId(message.sender) === selectedId ||
            getId(message.receiver) === selectedId
        )
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [messages, selectedId]
  );

  const lastMessageFor = (contactId) =>
    messages.find(
      (message) =>
        getId(message.sender) === contactId ||
        getId(message.receiver) === contactId
    );

  const send = async (event) => {
    event.preventDefault();
    const trimmed = content.trim();
    if (!trimmed || !selectedId) return;
    setSending(true);
    setError("");
    try {
      await apiRequest("/api/messages", {
        method: "POST",
        body: JSON.stringify({ receiver: selectedId, content: trimmed }),
      });
      setContent("");
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          Messages
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Communicate with candidates and recruiters
        </p>
      </div>

      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading ? (
        <div className="glass-card p-12 text-center">Loading messages...</div>
      ) : contacts.length === 0 ? (
        <div className="glass-card p-12 text-center text-slate-500">
          No active users are available to message yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
          <div className="glass-card p-3 overflow-y-auto">
            <div className="space-y-1">
              {contacts.map((contact) => {
                const contactId = getId(contact);
                const lastMessage = lastMessageFor(contactId);
                const preview = lastMessage
                  ? lastMessage.content
                  : contact.title || contact.role;
                return (
                  <button
                    key={contactId}
                    type="button"
                    onClick={() => setSelectedId(contactId)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                      selectedId === contactId
                        ? "bg-primary-50 dark:bg-primary-500/10 border border-primary-200 dark:border-primary-500/30"
                        : "hover:bg-slate-50 dark:hover:bg-dark-800"
                    }`}
                  >
                    <Avatar name={contact.name} size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-slate-800 dark:text-slate-100 truncate">
                        {contact.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {preview}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 glass-card flex flex-col min-h-0">
            <div className="p-4 border-b border-slate-200 dark:border-dark-700 flex items-center gap-3">
              <Avatar name={selectedContact?.name || ""} size="md" />
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                  {selectedContact?.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedContact?.title || selectedContact?.role}
                </p>
              </div>
            </div>

            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
              {conversation.length === 0 ? (
                <p className="text-center text-sm text-slate-500 py-8">
                  Start a conversation.
                </p>
              ) : (
                conversation.map((message, index) => {
                  const isOwnMessage = getId(message.sender) === getId(user);
                  return (
                    <motion.div
                      key={message._id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.02 }}
                      className={`flex gap-2 ${isOwnMessage ? "justify-end" : ""}`}
                    >
                      {!isOwnMessage && (
                        <Avatar name={selectedContact?.name || ""} size="sm" />
                      )}
                      <div
                        className={`rounded-2xl px-4 py-2 max-w-xs ${
                          isOwnMessage
                            ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-tr-sm"
                            : "bg-slate-100 dark:bg-dark-800 text-slate-700 dark:text-slate-200 rounded-tl-sm"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(message.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            <form
              onSubmit={send}
              className="p-4 border-t border-slate-200 dark:border-dark-700"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-dark-800 border-2 border-transparent focus:bg-white dark:focus:bg-dark-700 focus:border-primary-300 dark:focus:border-primary-500 outline-none text-sm text-slate-800 dark:text-slate-100"
                />
                <button
                  type="submit"
                  disabled={sending || !content.trim()}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-glow transition-all disabled:opacity-50"
                  aria-label="Send message"
                >
                  <FiSend className="text-lg" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Messages;
