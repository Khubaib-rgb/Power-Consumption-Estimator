const freqIn = document.getElementById("freq");
const voltIn = document.getElementById("volt");
const actIn = document.getElementById("act");

const calculateBtn = document.getElementById("calcbtn");
const resetBtn = document.getElementById("resetbtn");

const dynamicOut = document.getElementById("dynout");
const staticOut = document.getElementById("staout");
const totalPowerOut = document.getElementById("totout");
const energyOut = document.getElementById("enout");
const delayOut = document.getElementById("delout");
const outputsSection = document.getElementById("outputs");

const ctx = document.getElementById("powercanvas");

const graph = new Chart(ctx, {
    type: "scatter",
    data: {
        datasets: [{
            label: "Energy (nJ) vs Delay (ns)",
            data: [],
            backgroundColor: "red",
            pointRadius: 6,
            pointHoverRadius: 8,
            showLine: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                type: "linear",
                title: {
                    display: true,
                    text: "Delay (ns)",
                    color: "#e8ecf8"
                }
            },
            y: {
                title: {
                    display: true,
                    text: "Energy (nJ)",
                    color: "#e8ecf8"
                }
            }
        }
    }
});

function calculatePower() {
    const freqHz = parseFloat(freqIn.value) * 1e9;
    const voltage = parseFloat(voltIn.value);
    const activity = parseFloat(actIn.value);
    const capacitance = 10e-9;
    const leakage = 1e-3;
    console.log("Passed values:", { freqHz, voltage, activity });

    if (isNaN(freqHz) || isNaN(voltage) || isNaN(activity)) {
        // console.log("a value is missing ");
        alert("Please enter all values.");
        return;
    }

    if (voltage <= 0 || freqHz <= 0) {
        // console.log("Stopped: invalid voltage or frequency", { voltage, freqHz });
        alert("Freq and Volt must be greater than 0 ");
        return;
    }

    if (activity < 0 || activity > 1) {
        // console.log("Stopped: activity factor out of range", activity);
        alert("Activity Factor must be between 0 and 1.");
        return;
    }

    const voltageSq = voltage ** 2;
    const dynamicPower = activity * capacitance * voltageSq * freqHz;
    const staticPower = voltage * leakage;
    const totalPower = dynamicPower + staticPower;
    const delaySec = 1 / freqHz;
    const energyJoules = totalPower * delaySec;

    // console.log("Pow", { voltageSq, dynamicPower, staticPower, totalPower });
    const delayNs = delaySec * 1e9;
    const energyNj = energyJoules * 1e9;
    // console.log("delay and energy values:", { delayNs, energyNj });

    dynamicOut.textContent = dynamicPower.toFixed(4) + " W";
    staticOut.textContent = staticPower.toFixed(4) + " W";
    totalPowerOut.textContent = totalPower.toFixed(4) + " W";
    delayOut.textContent = delayNs.toFixed(2) + " ns";
    energyOut.textContent = energyNj.toFixed(2) + " nJ";

    graph.data.datasets[0].data.push({
        x: delayNs,
        y: energyNj
    });
    graph.data.datasets[0].data.sort((a, b) => a.x - b.x);
    graph.update();
    outputsSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    freqIn.value = "";
    voltIn.value = "";
    actIn.value = "";
}

function resetCalculation() {
    freqIn.value = "";
    voltIn.value = "";
    actIn.value = "";

    dynamicOut.textContent = "";
    staticOut.textContent = "";
    totalPowerOut.textContent = "";
    delayOut.textContent = "";
    energyOut.textContent = "";

    graph.data.datasets[0].data = [];
    graph.update();
}

calculateBtn.addEventListener("click", calculatePower);
resetBtn.addEventListener("click", resetCalculation);