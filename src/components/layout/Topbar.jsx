import { FiMenu, FiSearch, FiSun, FiMoon } from "react-icons/fi";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useTheme } from "../../context/ThemeContext";

export default function Topbar({ onOpenSidebar }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" className="lg:hidden" onClick={onOpenSidebar} aria-label="Open menu">
        <FiMenu />
      </Button>

      <div className="flex-1 relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <FiSearch />
        </span>
        <Input className="pl-10" placeholder="جستجو در داشبورد..." />
      </div>

      <Button variant="ghost" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === "dark" ? <FiSun /> : <FiMoon />}
      </Button>
    </div>
  );
}
