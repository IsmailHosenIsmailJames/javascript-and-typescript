// --- mockApi.js (Imagine this is imported from another file) ---
const fetchTelemetry = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: "BMS-01", status: "online", metrics: { voltage: 13.2, temp: 25, current: 10 } },
        { id: "BMS-02", status: "offline", metrics: { voltage: 12.8, temp: 22, current: 0 } },
        { id: "BMS-03", status: "online", metrics: { voltage: 14.1, temp: 30, current: 15 } },
        { id: "BMS-04", status: "online", metrics: { voltage: 13.0, temp: 28, current: 5 } }
      ]);
    }, 1000);
  });
};

export {fetchTelemetry};