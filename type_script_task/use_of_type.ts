type AppUpdate = {
    version : string,
    forceUpdate: boolean,
    releaseNote?:  string
}


let checkUpdate= (updateInfo: AppUpdate): boolean => updateInfo.forceUpdate;

console.log(checkUpdate({
    version: "1.2.1",
    forceUpdate: true,
    releaseNote: "A Release Note with what changed"
}));
 