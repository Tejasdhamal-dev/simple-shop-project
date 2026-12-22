import { Link } from "react-router-dom";

const VARIANTS = {
  primary: "bg-slate-900 text-white hover:bg-teal-600 active:scale-95",
  secondary: "bg-teal-600 text-white hover:bg-teal-700 active:scale-95",
  outline: "border border-slate-300 text-slate-700 hover:bg-slate-100",
  danger: "bg-rose-600 text-white hover:bg-rose-700",
  ghost: "text-teal-700 hover:bg-teal-50",
};

const SIZES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  fullWidth = false,
  className = "",
  type = "button",
  ...props
}) {
  const classes = `inline-flex items-center justify-center font-semibold rounded-lg transition cursor-pointer ${
    VARIANTS[variant] || VARIANTS.primary
  } ${SIZES[size] || SIZES.md} ${fullWidth ? "w-full" : ""} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
