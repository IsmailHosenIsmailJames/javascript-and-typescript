import { fetchTelemetry } from "./fake_api_fetch_battery_data.js";

let processBatteryData = async () => {
    // { id: "BMS-01", status: "online", metrics: { voltage: 13.2, temp: 25, current: 10 } },
    const batteryData = await fetchTelemetry();
    const proccessedDataWithInfo = batteryData.filter(
        battery => battery.status === "online"
    ).map(({id, metrics}) => {
        return {
            id: id,
            voltage: metrics.voltage,
            power: metrics.voltage * metrics.current,
            ...{system: "LiFePO4_4S", firmware: "v1.2"}
        }
    });

    const totalPower = proccessedDataWithInfo.reduce((sum, battery) => sum + battery.power,  0);     

    return {"data": proccessedDataWithInfo , "total_power": totalPower}
}

console.log("Featcing and Processing Data....");
const proccessedData = await processBatteryData();

console.log(`Featched Data :\n${JSON.stringify(proccessedData.data, null, 2)}`)
console.log(`Total Power: ${proccessedData.total_power}`);
