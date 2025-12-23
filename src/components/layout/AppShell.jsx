import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false); // برای موبایل Drawer

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-6 py-4">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4">
          {/* Desktop sidebar */}
          <div className="hidden lg:block">
            <Sidebar mode="desktop" />
          </div>

          {/* Mobile drawer */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setSidebarOpen(false)}
              />
              <div className="absolute right-0 top-0 h-full w-[82%] max-w-[320px] bg-white dark:bg-slate-950 p-3">
                <Sidebar mode="mobile" onClose={() => setSidebarOpen(false)} />
              </div>
            </div>
          )}

          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
