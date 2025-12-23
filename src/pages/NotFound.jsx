import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-slate-50 dark:bg-slate-950 px-4">
      <div className="text-center">
        <div className="text-3xl font-extrabold">404</div>
        <div className="mt-2 text-slate-500 dark:text-slate-400">صفحه پیدا نشد</div>
        <Link className="inline-block mt-4 underline font-bold" to="/app">بازگشت به داشبورد</Link>
      </div>
    </div>
  );
}
