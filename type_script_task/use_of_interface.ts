interface BasicReading  {
    value: number;
    unit: string
}

interface AdvanceReading extends BasicReading{
    accuracy: number
}

let logReading = (reading: number | AdvanceReading): void => {
    if(typeof reading == "number"){
        console.log(`Raw value: ${reading}`);
    } else {
        console.log(`Advanced reading: ${reading.value}, ${reading.unit} with ${reading.accuracy}% accuracy`);       
    }
}

logReading({value: 154, unit: "10", accuracy: 87})