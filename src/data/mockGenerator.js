function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function jitter(value, amount, min, max) {
  const delta = (Math.random() * 2 - 1) * amount;
  return clamp(Math.round((value + delta) * 10) / 10, min, max);
}

export function createInitialState() {
  return {
    kpis: {
      latencyMs: 30,
      uploadMbps: 58,
      downloadMbps: 152,
      onlineDevices: 5,
    },
    servers: [
      { id: "srv-1", name: "Server 1", tempC: 46 },
      { id: "srv-2", name: "Server 2", tempC: 40 },
      { id: "srv-3", name: "Server 3", tempC: 31 },
      { id: "srv-4", name: "Server 4", tempC: 32 },
    ],
    trafficSeries: [
      { day: "شنبه", value: 120 },
      { day: "یکشنبه", value: 100 },
      { day: "دوشنبه", value: 150 },
      { day: "سه‌شنبه", value: 80 },
      { day: "چهارشنبه", value: 210 },
      { day: "پنجشنبه", value: 175 },
      { day: "جمعه", value: 90 },
    ],
    activeUsersSeries: [
      { day: "شنبه", value: 55 },
      { day: "یکشنبه", value: 70 },
      { day: "دوشنبه", value: 65 },
      { day: "سه‌شنبه", value: 90 },
      { day: "چهارشنبه", value: 120 },
      { day: "پنجشنبه", value: 100 },
      { day: "جمعه", value: 80 },
    ],
    devices: Array.from({ length: 10 }).map((_, i) => {
      const idx = i + 1;
      const types = [
        "Router",
        "Switch",
        "Server",
        "PC",
        "Firewall",
        "Access Point",
      ];
      const type = types[i % types.length];
      return {
        id: `dev-${idx}`,
        name: `Device ${idx}`,
        type,
        ip: `192.168.1.${idx}`,
        trafficMbps: Math.floor(30 + Math.random() * 380),
        status: Math.random() > 0.25 ? "online" : "offline",
        lastSeenMin: Math.floor(Math.random() * 60),
      };
    }),
    alerts: [
      {
        id: "a1",
        level: "warning",
        text: "Latency spike detected on Router 1",
      },
      { id: "a2", level: "info", text: "New device connected: Access Point" },
      {
        id: "a3",
        text: "CPU usage is above 85%",
        level: "warning",
      },
      {
        id: "a4",
        text: "Packet loss detected on Server 2",
        level: "critical",
      },
    ],
  };
}

export function tickState(prev) {
  const next = structuredClone(prev);

  // KPI ها
  next.kpis.latencyMs = jitter(prev.kpis.latencyMs, 8, 10, 180);
  next.kpis.uploadMbps = jitter(prev.kpis.uploadMbps, 12, 1, 300);
  next.kpis.downloadMbps = jitter(prev.kpis.downloadMbps, 18, 5, 500);

  // online devices: وابسته به status دستگاه‌ها
  const devices = next.devices.map((d) => {
    // گاهی وضعیت عوض شود
    const flip = Math.random() < 0.06;
    const status = flip
      ? d.status === "online"
        ? "offline"
        : "online"
      : d.status;

    return {
      ...d,
      status,
      trafficMbps: clamp(jitter(d.trafficMbps, 25, 0, 500), 0, 500),
      lastSeenMin: status === "online" ? 0 : clamp(d.lastSeenMin + 1, 0, 999),
    };
  });
  next.devices = devices;
  next.kpis.onlineDevices = devices.filter((d) => d.status === "online").length;

  // دما سرورها
  next.servers = prev.servers.map((s) => ({
    ...s,
    tempC: jitter(s.tempC, 1.8, 20, 95),
  }));

  // سری نمودارها کمی نوسان
  next.trafficSeries = prev.trafficSeries.map((p) => ({
    ...p,
    value: jitter(p.value, 18, 20, 260),
  }));
  next.activeUsersSeries = prev.activeUsersSeries.map((p) => ({
    ...p,
    value: jitter(p.value, 12, 10, 160),
  }));

  // هشدار ساده وقتی latency بالا رفت
  if (next.kpis.latencyMs > 120 && Math.random() < 0.35) {
    next.alerts.unshift({
      id: crypto.randomUUID(),
      level: "critical",
      text: `High latency: ${next.kpis.latencyMs}ms`,
    });
    next.alerts = next.alerts.slice(0, 8);
  }

  return next;
}
