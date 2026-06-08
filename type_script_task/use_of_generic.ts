interface ConnectionStatus {
    isConnected: boolean
}

function filterConnected<T extends ConnectionStatus>(sensorData: T[]): T[] {
    return sensorData.filter((value) => value.isConnected);
}

interface SensorStatus extends ConnectionStatus {
    value: number
}

interface RelayStatus extends ConnectionStatus {
    isEnabled: boolean
}


interface BatterieStatus extends ConnectionStatus {
    chargeLeft: number
}

// List of Mock Data 
let listOfMockData: (SensorStatus | RelayStatus | BatterieStatus)[] = []


for (let i = 0; i < 20; i++) {
    if (i % 2 === 0) {
        // Push a SensorStatus (Let's randomize the connection status slightly)
        listOfMockData.push({
            isConnected: i % 4 === 0, // true for 0, 4, 8, etc.
            value: 20 + i
        });
    } else if (i % 3 === 0) {
        // Push a RelayStatus
        listOfMockData.push({
            isConnected: true,
            isEnabled: false
        });
    } else {
        // Push a BatterieStatus
        listOfMockData.push({
            isConnected: false,
            chargeLeft: 100 - i
        });
    }
}

// Call your function
const connectedDevices = filterConnected(listOfMockData);

console.log(`Total devices: ${listOfMockData.length}`);
console.log(`Connected devices: ${connectedDevices.length}`);
console.log(connectedDevices);