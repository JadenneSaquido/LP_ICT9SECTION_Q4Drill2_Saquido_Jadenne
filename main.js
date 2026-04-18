function calculateHeatIndex() {
    let temperature = parseFloat(document.getElementById('tempInput').value);
    let humidity = parseFloat(document.getElementById('humidInput').value);

    if (isNaN(temperature) || isNaN(humidity)) {
        alert("Please enter valid numbers for both fields.");
        return;
    }

    let heatIndex = temperature + (0.33 * humidity) - 4;
    let status = "";

    if (heatIndex <= 27) {
        status = "Comfortable/Cool";
    } else if (heatIndex >= 28 && heatIndex <= 32) {
        status = "Warm";
    } else if (heatIndex >= 33 && heatIndex <= 37) {
        status = "Hot";
    } else if (heatIndex >= 38 && heatIndex <= 41) {
        status = "Very Hot/Caution";
    } else if (heatIndex >= 42) {
        status = "Extreme Heat/Danger";
    }

    window.alert("Heat Index: " + heatIndex.toFixed(1) + "°C\nStatus: " + status);
}