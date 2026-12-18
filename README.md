# ⚡ Power Consumption Estimator

<p align="center">
  <b>An interactive processor power analysis and energy-efficiency visualization tool.</b>
</p>

<p align="center">
  <a href="https://power-consumption.netlify.app/">
    <img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Visit_Website-d4af37?style=for-the-badge" />
  </a>
  &nbsp;
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  &nbsp;
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  &nbsp;
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  &nbsp;
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" />
</p>

---

## 📌 About The Project

**Power Consumption Estimator** is an interactive web application designed to demonstrate how different processor parameters influence power consumption and energy efficiency.

Users can adjust processor frequency, voltage, and activity factor to calculate dynamic power, static power, total power, energy consumption, and processing delay.

The application also features an interactive **Energy-Delay Trade-off Graph**, allowing users to explore the relationship between processor performance and energy efficiency.

## ✨ Features

- ⚡ **Dynamic Power Calculation** – Estimates power consumption caused by switching activity.
- 🔋 **Static Power Calculation** – Models power consumed independently of switching activity.
- 📊 **Total Power Analysis** – Displays the combined power consumption.
- ⏱️ **Energy & Delay Estimation** – Calculates energy usage and processing delay.
- 📈 **Interactive Graph** – Visualizes the relationship between energy consumption and delay.
- 🎛️ **Adjustable Parameters** – Experiment with frequency, voltage, and activity factor.
- 🔄 **Reset Functionality** – Easily restore the input values.

## 🧮 Calculations & Formulas

The application uses simplified processor power models.

**1. Dynamic Power**

$$P_{dynamic} = \alpha \times C \times V^2 \times f$$

Represents power consumed due to switching activity within the processor.

**2. Static Power**

$$P_{static} = V \times L$$

Estimates leakage power based on supply voltage and the leakage constant.

**3. Total Power**

$$P_{total} = P_{dynamic} + P_{static}$$

Calculates the combined dynamic and static power consumption.

**4. Energy**

$$E = P_{total} \times t$$

Calculates the energy consumed during the estimated processing time.

**5. Processing Delay**

$$t = \frac{1}{f}$$

Estimates processing delay as the reciprocal of operating frequency.

Where:
<h2>📖 Variable Definitions</h2>

<table>
  <thead>
    <tr>
      <th>Symbol</th>
      <th>Description</th>
      <th>Used In</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>α</b></td>
      <td>Activity factor – switching activity of the processor</td>
      <td>Dynamic Power</td>
    </tr>
    <tr>
      <td><b>C</b></td>
      <td>Capacitance – represents circuit capacitance</td>
      <td>Dynamic Power</td>
    </tr>
    <tr>
      <td><b>V</b></td>
      <td>Supply voltage – operating voltage of the processor</td>
      <td>Dynamic & Static Power</td>
    </tr>
    <tr>
      <td><b>f</b></td>
      <td>Operating frequency – processor cycles per second</td>
      <td>Power & Delay</td>
    </tr>
    <tr>
      <td><b>P</b></td>
      <td>Power consumption – rate of electrical energy usage</td>
      <td>Total Power</td>
    </tr>
    <tr>
      <td><b>E</b></td>
      <td>Energy consumption – total energy used over time</td>
      <td>Energy Calculation</td>
    </tr>
    <tr>
      <td><b>t</b></td>
      <td>Processing delay – estimated time per processor cycle</td>
      <td>Delay & Energy</td>
    </tr>
  </tbody>
</table>
## 🛠️ Built With
<h2 align="center">🛠️ Built With</h2>

<table align="center">
  <tr>
    <td align="center" width="25%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="40"/><br/>
      <b>HTML5</b><br/>
      <sub>Webpage Structure</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="40"/><br/>
      <b>CSS3</b><br/>
      <sub>Styling & Layout</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="40"/><br/>
      <b>JavaScript</b><br/>
      <sub>Calculations & Logic</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://www.chartjs.org/img/chartjs-logo.svg" width="40"/><br/>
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

Open `index.html` in your browser.

No additional build tools are required.

## 🌐 Live Demo

Try the application here:

👉 https://power-consumption.netlify.app/

## 🎯 Project Objective

The main objective of this project is to demonstrate fundamental computer architecture concepts through a practical, interactive web application.

It provides a visual understanding of how changes in processor operating parameters affect power consumption, energy usage, and performance.

## 👨‍💻 Developed By

**Khubaib Ahmed & Abu Bakr**

Developed as part of a Computer Architecture academic project.

---

<p align="center">
  <b>⚡ Exploring the balance between processor performance and energy efficiency.</b>
</p>
