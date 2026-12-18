# ⚡ Power Consumption Estimator

<p align="center">
  <b>An interactive processor power analysis and energy-efficiency visualization tool.</b>
</p>

<p align="center">
  <a href="https://power-consumption.netlify.app/">
    <img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Visit_Website-d4af37?style=for-the-badge" alt="Live demo" />
  </a>
  &nbsp;
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  &nbsp;
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  &nbsp;
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  &nbsp;
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Chart.js" />
</p>

<!-- Add a screenshot: save it as docs/screenshot.png, then uncomment the block below.
<p align="center">
  <img src="docs/screenshot.png" alt="Power Consumption Estimator screenshot" width="800" />
</p>
-->

---

## 📌 About The Project

**Power Consumption Estimator** is an interactive web application that demonstrates how processor parameters influence power consumption and energy efficiency.

Users can adjust **frequency**, **voltage**, and **activity factor** to calculate dynamic power, static power, total power, energy consumption, and processing delay.

The app also includes an interactive **Energy-Delay Trade-off Graph** for exploring the relationship between processor performance and energy efficiency.

## ✨ Features

- ⚡ **Dynamic Power Calculation** – Estimates power consumed by switching activity.
- 🔋 **Static Power Calculation** – Models leakage power that is independent of switching activity.
- 📊 **Total Power Analysis** – Displays the combined power consumption.
- ⏱️ **Energy & Delay Estimation** – Calculates energy usage and processing delay.
- 📈 **Interactive Graph** – Visualizes the energy-delay trade-off.
- 🎛️ **Adjustable Parameters** – Experiment with frequency, voltage, and activity factor.
- 🔄 **Reset Functionality** – Restore the default input values in one click.

## 🧮 Calculations & Formulas

The application uses simplified processor power models.

**1. Dynamic Power**

$$P_{dynamic} = \alpha \times C \times V^2 \times f$$

Power consumed by switching activity inside the processor.

**2. Static Power**

$$P_{static} = V \times L$$

Leakage power, based on the supply voltage and a leakage constant.

**3. Total Power**

$$P_{total} = P_{dynamic} + P_{static}$$

**4. Processing Delay**

$$t = \frac{1}{f}$$

Delay is estimated as the reciprocal of the operating frequency (time per cycle).

**5. Energy**

$$E = P_{total} \times t$$

Energy consumed over the estimated processing time.

### 📖 Variable Definitions

| Symbol | Variable | Definition |
| :---: | :--- | :--- |
| `α` | Activity factor | Fraction of the circuit switching per cycle |
| `C` | Capacitance | Effective switching capacitance of the circuit |
| `V` | Supply voltage | Operating voltage of the processor |
| `f` | Operating frequency | Processor cycles per second |
| `L` | Leakage constant | Constant used to model static (leakage) power |
| `P` | Power | Rate of electrical energy usage |
| `E` | Energy | Total energy used over time |
| `t` | Processing delay | Estimated time per processor cycle |

## 🛠️ Built With

<table align="center">
  <tr>
    <td align="center" width="25%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="40" alt="HTML5"/><br/>
      <b>HTML5</b><br/>
      <sub>Webpage Structure</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="40" alt="CSS3"/><br/>
      <b>CSS3</b><br/>
      <sub>Styling & Layout</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="40" alt="JavaScript"/><br/>
      <b>JavaScript</b><br/>
      <sub>Calculations & Logic</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://www.chartjs.org/img/chartjs-logo.svg" width="40" alt="Chart.js"/><br/>
      <b>Chart.js</b><br/>
      <sub>Data Visualization</sub>
    </td>
  </tr>
</table>

## 🚀 Getting Started

Want to run the project locally?

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

**2. Open the project folder**

```bash
cd YOUR-REPOSITORY
```

**3. Run the application**

Open `index.html` in your browser. No build tools are required.

## 🌐 Live Demo

👉 **https://power-consumption.netlify.app/**

## 🎯 Project Objective

To demonstrate fundamental computer architecture concepts through a practical, interactive web application, giving a visual understanding of how operating parameters affect power consumption, energy usage, and performance.

## 👨‍💻 Developed By

**Khubaib Ahmed** & **Abu Bakr**

Developed as part of a Computer Architecture academic project at Alte University.

---

<p align="center">
  <b>⚡ Exploring the balance between processor performance and energy efficiency.</b>
</p>
