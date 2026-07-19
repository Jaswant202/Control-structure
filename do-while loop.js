let loadingPercentage = 0;

do {
    console.log("Loading... Progress: " + loadingPercentage + "%");
    loadingPercentage += 25; 
} while (loadingPercentage <= 100);

console.log("Done! Webpage loaded successfully.");