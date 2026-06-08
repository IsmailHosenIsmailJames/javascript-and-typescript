// The current state of our application before the new data arrives
const currentState = {
  systemMode: "auto",
  activeNodes: ["NodeMCU-Alpha"],
  offlineAlerts: ["ESP32-Delta"] // Delta went offline yesterday
};

// A new batch of MQTT messages just arrived
const incomingMQTTBatch = [
  { nodeId: "ESP32-Beta", status: "online", temp: 26.5 },
  { nodeId: "ESP32-Gamma", status: "offline", temp: null },
  { nodeId: "NodeMCU-Alpha", status: "online", temp: 24.0 }
];

let updateSystemState = (currentState, batch) => {
    const online = batch.filter((node) => node.status === "online").map(({nodeId})=> nodeId);
    const offline = batch.filter((node) => node.status ==="offline").map(({nodeId})=> nodeId);

    return {
        ...currentState,
        activeNodes: [...new Set([...currentState.activeNodes , ...online])],
        offlineAlerts: [...new Set([...currentState.offlineAlerts, ...offline])]
        
    }
}

console.log(updateSystemState(currentState, incomingMQTTBatch));

