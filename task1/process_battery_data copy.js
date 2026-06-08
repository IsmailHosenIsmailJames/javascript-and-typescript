import { fetchTelemetry } from "./fake_api_fetch_battery_data.js";

let processBatteryData = async () => {
    // { id: "BMS-01", status: "online", metrics: { voltage: 13.2, temp: 25, current: 10 } },
    const batteryData = await fetchTelemetry();
    const activeBattery = batteryData.filter(battery => {
        if(battery.status === "online"){
            return true;
        } else {
            return false;
        }
    });

    const activeBatteryWithPowerInfo = activeBattery.map((battery) => {
        let {metrics} = battery;
        metrics["power"] = metrics.voltage * metrics.current;
        return {...battery, ...{"metrics":metrics, system: "LiFePO4_4S", firmware: "v1.2"}}
    })

    // console.log(activeBatteryWithPowerInfo);

    const totalPower = activeBatteryWithPowerInfo.reduce((currentPower, battery) => currentPower + battery.metrics.power,  0)

    console.log(typeof(activeBatteryWithPowerInfo));
    

    return {"data": activeBatteryWithPowerInfo , "total_power": totalPower}
}

console.log("Featcing and Processing Data....");
const proccessedData = await processBatteryData();

console.log(`Featched Data :\n${JSON.stringify(proccessedData.data, null, 2)}`)
console.log(`Total Power: ${proccessedData.total_power}`);
