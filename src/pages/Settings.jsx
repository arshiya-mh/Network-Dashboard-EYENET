import { useState, useEffect } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import {
  FiRefreshCw,
  FiBell,
  FiAlertTriangle,
  FiInfo,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

const LS_KEY = "dashboard_settings";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { logout } = useAuth();

  const [settings, setSettings] = useState({
    autoRefresh: true,
    showAlerts: true,
    criticalAlerts: true,
    systemAlerts: true,
    infoAlerts: false,
  });

  // load settings
  useEffect(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  // save settings
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(settings));
  }, [settings]);

  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const ToggleButton = ({ value, onClick, icon }) => (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition
        ${
          value
            ? "bg-emerald-500 text-white hover:bg-emerald-600"
            : "bg-rose-500 text-white hover:bg-rose-600"
        }`}
    >
      {icon}
      {value ? "فعال" : "غیرفعال"}
    </button>
  );

  return (
    <div className="space-y-4">

      {/* Appearance */}
      <Card className="p-4">
        <div className="font-[yeakn] mb-3">تنظیمات ظاهری</div>

        <div className="flex items-center justify-between">
          <span className="text-slate-500 font-[lale] dark:text-slate-400">
            تم نمایش
          </span>
          <div className="flex  font-[lale]  gap-2">
            <Button
              variant={theme === "dark" ? "primary" : "ghost"}
              onClick={() => setTheme("dark")}
            >
              تیره
            </Button>
            <Button
              variant={theme === "light" ? "primary" : "ghost"}
              onClick={() => setTheme("light")}
            >
              روشن
            </Button>
          </div>
        </div>
      </Card>

      {/* Dashboard */}
      <Card className="p-4">
        <div className="font-[yekan] mb-3">تنظیمات داشبورد</div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="flex  font-[lale]  items-center gap-2 text-slate-500 dark:text-slate-400">
              <FiRefreshCw />
              بروزرسانی خودکار داده‌ها
            </span>
            <ToggleButton
              value={settings.autoRefresh}
              onClick={() => toggle("autoRefresh")}
              icon={settings.autoRefresh ? <FiCheckCircle /> : <FiXCircle />}
            />
          </div>

          <div className="flex justify-between items-center">
            <span className="flex  font-[lale]  items-center gap-2 text-slate-500 dark:text-slate-400">
              <FiBell />
              نمایش هشدارها
            </span>
            <ToggleButton
              value={settings.showAlerts}
              onClick={() => toggle("showAlerts")}
              icon={settings.showAlerts ? <FiBell /> : <FiXCircle />}
            />
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-4">
        <div className="font-[yekan] mb-3">اعلان‌ها</div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="flex items-center  font-[lale]  gap-2 text-slate-500 dark:text-slate-400">
              <FiAlertTriangle />
              هشدارهای بحرانی
            </span>
            <ToggleButton
              value={settings.criticalAlerts}
              onClick={() => toggle("criticalAlerts")}
              icon={
                settings.criticalAlerts ? <FiAlertTriangle /> : <FiXCircle />
              }
            />
          </div>

          <div className="flex justify-between items-center">
            <span className="flex  font-[lale]  items-center gap-2 text-slate-500 dark:text-slate-400">
              <FiCheckCircle />
              هشدارهای سیستمی
            </span>
            <ToggleButton
              value={settings.systemAlerts}
              onClick={() => toggle("systemAlerts")}
              icon={
                settings.systemAlerts ? <FiCheckCircle /> : <FiXCircle />
              }
            />
          </div>

          <div className="flex  justify-between items-center">
            <span className="flex font-[lale] items-center gap-2 text-slate-500 dark:text-slate-400">
              <FiInfo />
              هشدارهای اطلاعاتی
            </span>
            <ToggleButton
              value={settings.infoAlerts}
              onClick={() => toggle("infoAlerts")}
              icon={settings.infoAlerts ? <FiInfo /> : <FiXCircle />}
            />
          </div>
        </div>
      </Card>

      {/* System */}
      <Card className="p-4">
        <div className="font-[yekan] mb-3">سیستم</div>

        <div className="flex font-[lale] flex-col sm:flex-row gap-3">
          <Button variant="danger" onClick={logout}>
            خروج از حساب کاربری
          </Button>

          <Button
            variant="ghost"
            onClick={() => window.location.reload()}
          >
            بارگذاری مجدد داشبورد
          </Button>
        </div>
      </Card>

    </div>
  );
}
