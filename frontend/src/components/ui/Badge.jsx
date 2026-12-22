const COLORS = {
  indigo: "bg-indigo-100 text-indigo-700",
  emerald: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-800",
  rose: "bg-rose-100 text-rose-700",
  slate: "bg-slate-100 text-slate-700",
};

export default function Badge({ children, variant = "indigo", className = "" }) {
  return (
    <span
      className={`inline-block text-xs px-2.5 py-0.5 rounded-full font-semibold ${
        COLORS[variant] || COLORS.indigo
      } ${className}`}
    >
      {children}
    </span>
  );
}
