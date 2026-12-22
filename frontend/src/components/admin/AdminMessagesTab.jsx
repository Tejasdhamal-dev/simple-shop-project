import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";

export default function AdminMessagesTab() {
  const { messages, toggleMessageRead, deleteMessage } = useStore();
  const { showToast } = useToast();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
        Contact Messages ({messages.length})
      </h2>
      {messages.length === 0 ? (
        <p className="text-sm text-slate-500">No contact messages yet.</p>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`border rounded-xl p-4 flex flex-col md:flex-row md:items-start md:justify-between gap-4 ${
                msg.read
                  ? "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  : "border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/30"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {msg.name}
                  </span>
                  <span className="text-xs text-slate-500">({msg.email})</span>
                  {!msg.read && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-teal-600 text-white font-semibold">
                      New
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  {msg.id} &bull; {msg.createdAt}
                </p>
                <p className="pt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => {
                    toggleMessageRead(msg.id);
                    showToast(msg.read ? "Marked unread" : "Marked read", "info");
                  }}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {msg.read ? "Mark Unread" : "Mark Read"}
                </button>
                <button
                  onClick={() => {
                    deleteMessage(msg.id);
                    showToast("Message deleted", "info");
                  }}
                  className="text-sm text-rose-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
