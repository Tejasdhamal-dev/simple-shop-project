export default function Input({
  label,
  as = "input",
  className = "",
  ...props
}) {
  const fieldClass = `w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 ${className}`;

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1">
          {label}
        </label>
      )}
      {as === "textarea" ? (
        <textarea className={fieldClass} {...props} />
      ) : (
        <input className={fieldClass} {...props} />
      )}
    </div>
  );
}
