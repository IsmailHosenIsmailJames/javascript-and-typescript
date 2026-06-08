import { fetchUserProfile, fetchDeviceConfig } from "./mockApi.js";

let  initDashboard =async (deviceId) => {
    try {
        const {name: user, theme} = await fetchUserProfile();
        const {protocol: connection, firmware: version} = await fetchDeviceConfig(deviceId);
        return {
          status: "success",
          user,
          theme,
          connection,
          version
        }
        
    } catch (error) {
       return { status: "error", message: error }
    }
}

console.log(await initDashboard());