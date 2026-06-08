// --- mockApi.js ---

// Simulates fetching user details (takes 1 second)
const fetchUserProfile = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: "U-99", name: "Ismail", role: "admin", theme: "dark" });
    }, 1000);
  });
};

// Simulates fetching device config (takes 1.5 seconds)
// Note: This API sometimes throws an error if the network is bad!
const fetchDeviceConfig = (deviceId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!deviceId) {
        reject("Error: No device ID provided!");
      } else {
        resolve({ deviceId, protocol: "MQTT", active: true, firmware: "v2.1" });
      }
    }, 1500);
  });
};

export default {fetchDeviceConfig, fetchUserProfile};

// --- main.js ---
// TODO: Write your initDashboard function here


