interface ApiResponse<T> {
    isSuccess: boolean;
    message: string;
    data: T;

}

interface PowerStation {
    serialNumber: string;
    model: string;
    capacityWh: number;
    currentChargePercent: number;
    isCharging: boolean;
    internalTempC: number;
}

type StationCardData = Pick<PowerStation, "model" | "currentChargePercent" | "isCharging">;

type StationUpdatePayload = Omit<Partial<PowerStation>, "serialNumber">;

let updateStation = (id: string, payload: StationUpdatePayload): ApiResponse<PowerStation> => {

    let userPowerStationDataByID: PowerStation = {
        serialNumber: "string",
        model: "string",
        capacityWh: 100,
        currentChargePercent: 80,
        isCharging: true,
        internalTempC: 37
    }

    let updatedPoweStationData: PowerStation = {
        ... userPowerStationDataByID,
        ... payload
    }
    return {
        isSuccess: true,
        message: "Power station data updated successfully",
        data: updatedPoweStationData
    };
}

console.log(updateStation("392784", { "capacityWh": 300, isCharging:false, internalTempC: 25}));
