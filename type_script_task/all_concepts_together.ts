// --- 1. THE DATA MODELS ---

interface BaseNode {
    id: string;
    status: "online" | "offline";
    lastSeen: number;
}

interface BatteryNode extends BaseNode {
    type: "BATTERY";
    voltage: number;
    current: number; // in Amps
    cells: number;
}

interface EnvNode extends BaseNode {
    type: "ENVIRONMENT";
    temperatureC: number;
    humidity: number;
}

// A discriminated union of valid node types
type ValidNode = BatteryNode | EnvNode;

// --- 2. THE RAW, UNPREDICTABLE MQTT DATA ---
// Notice the 'any' type. The backend just threw this at us.
// Some data is missing the 'type' tag entirely!

const rawMqttBatch: any[] = [
    { id: "BMS-Alpha", status: "online", lastSeen: 1718000000, type: "BATTERY", voltage: 13.2, current: 15, cells: 4 },
    { id: "ESP-Temp-1", status: "online", lastSeen: 1718000050, type: "ENVIRONMENT", temperatureC: 36.5, humidity: 45 },
    { id: "BMS-Beta", status: "offline", lastSeen: 1717000000, type: "BATTERY", voltage: 12.8, current: 0, cells: 4 },
    { id: "GHOST-NODE", status: "online", lastSeen: 1718000100, voltage: 14.2 }, // Malformed! Missing 'type'
    { id: "BMS-Gamma", status: "online", lastSeen: 1718000010, type: "BATTERY", voltage: 11.5, current: 25, cells: 4 },
    { id: "ESP-Temp-2", status: "online", lastSeen: 1718000020, type: "ENVIRONMENT", temperatureC: 22.0, humidity: 60 }
];


// Challenge 1: The Type Guard

let isValidNode = (node: any): node is ValidNode =>
    typeof node == "object" &&
    "id" in node &&
    "status" in node &&
    "type" in node &&
    (node.type == "ENVIRONMENT" || node.type == "BATTERY");

// Challenge 2: Sanitize & Normalize (.filter and .map)

type UiCardData = Pick<BaseNode, "id" | "status"> & { "displayMetrics": string, "isCritical": boolean }

let generateUiCards = (validNodes: ValidNode[]): UiCardData[] => {
    return validNodes.filter((validNode) => validNode.status == "online").map((node) => {
        return {
            id: node.id,
            status: node.status,
            displayMetrics: node.type == "BATTERY" ? `Power: [${node.voltage * node.current}]W` : `Temp: [${node.temperatureC}]°C`,
            isCritical: node.type == "BATTERY" ? node.voltage < 12.0 : node.temperatureC > 35.0
        }
    });
}

// Challenge 3: Aggregation (.reduce)

let calculateTotalFleetPower = (validNodes: ValidNode[]): number => {
    return validNodes
        .filter((validNode): validNode is ValidNode => validNode.type == "BATTERY" && validNode.status == "online")
        .reduce((totalPower, validNode) => totalPower + (validNode as BatteryNode).voltage * (validNode as BatteryNode).current, 0);
}

// Challenge 4: The Execution Pipeline

let validNodes = rawMqttBatch.filter((node) => isValidNode(node))

console.log("Generated UI Cards: \n" + JSON.stringify(generateUiCards(validNodes), null, 2));
console.log("Total Fleet Power: " + calculateTotalFleetPower(validNodes))
