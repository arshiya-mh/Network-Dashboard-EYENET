import { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { createInitialState, tickState } from "../data/mockGenerator";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { FiClock, FiUploadCloud, FiDownloadCloud, FiWifi } from "react-icons/fi";

function KPI({ title, value, icon }) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 font-[yekan]">{title}</div>
          <div className="text-2xl font-extrabold mt-2 font-[lale]">{value}</div>
        </div>
        <div className="text-xl text-slate-500 dark:text-slate-300">{icon}</div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const [state, setState] = useState(() => createInitialState());

  useEffect(() => {
    const id = setInterval(() => setState((s) => tickState(s)), 1000);
    return () => clearInterval(id);
  }, []);
  
  return (
    <div dir="rtl" className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <KPI title="تاخیر شبکه" value={`${state.kpis.latencyMs} ms`} icon={<FiClock />} />
        <KPI title="سرعت آپلود" value={`${state.kpis.uploadMbps} Mbps`} icon={<FiUploadCloud />} />
        <KPI title="سرعت دانلود" value={`${state.kpis.downloadMbps} Mbps`} icon={<FiDownloadCloud />} />
        <KPI title="دستگاه‌های آنلاین" value={`${state.kpis.onlineDevices}`} icon={<FiWifi />} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3 font-[lale]">
            <div>نمودار کاربران فعال</div>
            <Badge tone="neutral">هفتگی</Badge>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={state.activeUsersSeries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between mb-3 font-[lale]">
            <div>نمودار ترافیک شبکه</div>
            <Badge tone="neutral">Mbps</Badge>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={state.trafficSeries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="font-extrabold mb-3 font-[lale]">دما سرورها</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {state.servers.map((s) => (
              <Card key={s.id} className="p-4 bg-slate-50 dark:bg-slate-950/40">
                <div className="flex items-center justify-between">
                  <div className="font-[lale]">{s.name}</div>
                  <Badge tone={s.tempC >= 80 ? "danger" : s.tempC >= 65 ? "warn" : "ok"}>
                    {s.tempC}°C
                  </Badge>
                </div>
                <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-[yekan]">
                  وضعیت حرارتی به‌روزرسانی می‌شود.
                </div>
              </Card>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <div className="font-[lale] mb-3">هشدارها</div>
          <div className="space-y-2">
            {state.alerts.map((a) => (
              <div key={a.id} className="flex items-center justify-between rounded-xl border border-slate-200/60 dark:border-slate-700/60 p-3">
                <div className="text-sm font-semibold">{a.text}</div>
                <Badge tone={a.level === "critical" ? "danger" : a.level === "warning" ? "warn" : "neutral"}>
                  {a.level}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
