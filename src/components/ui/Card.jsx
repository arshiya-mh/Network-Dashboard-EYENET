export default function Card({ className = "", children }) {
  return (
    <div className={`rounded-2xl border border-slate-200/40 dark:border-slate-700/50 bg-white dark:bg-slate-900 shadow-dashboard ${className}`}>
      {children}
    </div>
  );
}
