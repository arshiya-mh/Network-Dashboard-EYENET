import { NavLink, useNavigate } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";
import { FiGrid, FiTrendingUp, FiCpu, FiUser, FiSettings, FiLogOut, FiX } from "react-icons/fi";

const nav = [
  { to: "/app", label: "داشبورد", icon: <FiGrid /> },
  { to: "/app/analytics", label: "تحلیل‌ها", icon: <FiTrendingUp /> },
  { to: "/app/devices", label: "دستگاه‌ها", icon: <FiCpu /> },
  { to: "/app/profile", label: "پروفایل", icon: <FiUser /> },
  { to: "/app/settings", label: "تنظیمات", icon: <FiSettings /> },
];

export default function Sidebar({ mode = "desktop", onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Card className="p-3 sticky top-4">
      <div className="flex items-center justify-between font-[yekan]">
        <div className="text-sm font-extrabold">
          داشبورد شبکه
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{user?.email}</div>
        </div>
        {mode === "mobile" && (
          <Button variant="ghost" onClick={onClose} aria-label="Close">
            <FiX />
          </Button>
        )}
      </div>

      <div className="mt-3 space-y-1 font-[lale]">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/app"}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition
               ${isActive ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`
            }
            onClick={() => mode === "mobile" && onClose?.()}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      <div className="mt-4 border-t border-slate-200/60 dark:border-slate-700/60 pt-3 font-[lale]">
        <Button
          variant="danger"
          className="w-full gap-2"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          <FiLogOut />
          خروج
        </Button>
      </div>
    </Card>
  );
}
