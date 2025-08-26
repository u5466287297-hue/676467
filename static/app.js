let chart;
let chartConfig;
const ctx = document.getElementById("chart").getContext("2d");

async function fetchData(asset) {
    const res = await fetch(`/api/signal?asset=${asset}`);
    return await res.json();
}

function updateUI(data) {
    document.getElementById("currentSignal").innerText = data.signal;
    document.getElementById("countdown").innerText = data.countdown !== null ? data.countdown + "s" : "-";

    const historyList = document.getElementById("signalHistory");
    historyList.innerHTML = "";
    data.history.forEach(h => {
        const li = document.createElement("li");
        li.textContent = h;
        historyList.appendChild(li);
    });

    if (!chart) {
        chartConfig = {
            type: "line",
            data: {
                labels: data.chart.labels,
                datasets: [
                    { label: "Close", data: data.chart.close, borderColor: "blue", fill: false },
                    { label: "EMA5", data: data.chart.ema5, borderColor: "orange", fill: false },
                    { label: "EMA20", data: data.chart.ema20, borderColor: "purple", fill: false },
                    { label: "RSI", data: data.chart.rsi, borderColor: "green", fill: false, yAxisID: "y1" },
                    { label: "MACD", data: data.chart.macd, borderColor: "red", fill: false, yAxisID: "y1" },
                    { label: "MACD Signal", data: data.chart.macd_signal, borderColor: "pink", fill: false, yAxisID: "y1" },
                    { label: "ATR", data: data.chart.atr, borderColor: "gray", fill: false, yAxisID: "y1" }
                ]
            },
            options: {
                responsive: true,
                interaction: { mode: "index", intersect: false },
                stacked: false,
                scales: {
                    y: { type: "linear", display: true, position: "left" },
                    y1: { type: "linear", display: true, position: "right", grid: { drawOnChartArea: false } }
                }
            }
        };
        chart = new Chart(ctx, chartConfig);
    } else {
        chart.data.labels = data.chart.labels;
        chart.data.datasets[0].data = data.chart.close;
        chart.data.datasets[1].data = data.chart.ema5;
        chart.data.datasets[2].data = data.chart.ema20;
        chart.data.datasets[3].data = data.chart.rsi;
        chart.data.datasets[4].data = data.chart.macd;
        chart.data.datasets[5].data = data.chart.macd_signal;
        chart.data.datasets[6].data = data.chart.atr;
        chart.update();
    }
}

async function refresh() {
    const asset = document.getElementById("assetSelect").value;
    const data = await fetchData(asset);
    updateUI(data);
}

document.getElementById("assetSelect").addEventListener("change", refresh);
setInterval(refresh, 5000);
refresh();
