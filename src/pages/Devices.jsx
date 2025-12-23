import { useEffect, useMemo, useState } from "react";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Input from "../components/ui/Input";
import { createInitialState, tickState } from "../data/mockGenerator";

export default function Devices() {
  const [state, setState] = useState(() => createInitialState());
  const [q, setQ] = useState("");

  useEffect(() => {
    const id = setInterval(() => setState((s) => tickState(s)), 1200);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return state.devices;
    return state.devices.filter((d) =>
      [d.name, d.type, d.ip].some((x) => String(x).toLowerCase().includes(term))
    );
  }, [q, state.devices]);

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="font-[lale]">دستگاه‌ها</div>
          <div className="w-full font-[lale] sm:w-[360px]">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو: نام / نوع / IP" />
          </div>
        </div>
      </Card>

      <Card className="p-2 overflow-x-auto">
        <table className="min-w-[820px] w-full text-sm">
          <thead className="text-slate-500 font-[lale] dark:text-slate-400">
            <tr className="border-b border-slate-200/60 dark:border-slate-700/60">
              <th className="p-3 text-right">نام دستگاه</th>
              <th className="p-3 text-right">نوع</th>
              <th className="p-3 text-right">وضعیت</th>
              <th className="p-3 text-right">IP</th>
              <th className="p-3 text-right">ترافیک (Mbps)</th>
              <th className="p-3 text-right">آخرین مشاهده</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((d) => (
              <tr key={d.id} className="border-b font-[yekan] border-slate-200/40 dark:border-slate-700/40">
                <td className="p-3 font-bold">{d.name}</td>
                <td className="p-3">{d.type}</td>
                <td className="p-3">
                  <Badge tone={d.status === "online" ? "ok" : "danger"}>
                    {d.status === "online" ? "فعال" : "غیرفعال"}
                  </Badge>
                </td>
                <td className="p-3 font-mono">{d.ip}</td>
                <td className="p-3">{d.trafficMbps}</td>
                <td className="p-3">{d.status === "online" ? "اکنون" : `${d.lastSeenMin} دقیقه قبل`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
