function delayCalculation() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Calculation done!");
        }, 2000);
    });
}

async function doActivity() {
    console.log("Starting...");

    let result = await delayCalculation(); // waits here
    console.log(result);

    console.log("Finished!");
}

doActivity();
