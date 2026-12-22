export default function Card({ children, className = "", padding = "p-6" }) {
  return (
    <div
      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
