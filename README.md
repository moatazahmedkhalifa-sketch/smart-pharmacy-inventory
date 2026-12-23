
# 🧠 NeuroPharm AI – Smart Pharmacy Inventory System

<p align="center">
  <img src="dashboard.png" alt="NeuroPharm AI Dashboard" width="900"/>
</p>

<p align="center">
  <strong>An AI-Powered Pharmacy Inventory Management System</strong>
</p>

---

## 📌 Project Overview

**NeuroPharm AI** is a modern full-stack pharmacy inventory management system designed to make inventory monitoring smarter and more efficient.

The system combines a responsive React frontend with a Python Flask backend and a Simple Linear Regression model to analyze historical sales data, predict future medicine demand, and generate intelligent inventory alerts.

By using historical sales patterns, NeuroPharm AI helps pharmacy managers monitor stock levels, identify slow-moving products, and make better inventory decisions.

---

## 🚀 Key Features

### 1. Executive Dashboard
- Displays important inventory KPIs.
- Shows the total number of unique medicines.
- Monitors low-stock products.
- Identifies slow-moving inventory.
- Displays AI prediction accuracy.

### 2. Inventory Management
- Displays available medicines and their categories.
- Monitors current stock quantities.
- Shows product prices and inventory status.
- Displays AI-predicted demand.

### 3. AI Demand Analytics
- Analyzes historical medicine sales.
- Uses Simple Linear Regression for demand forecasting.
- Visualizes historical and predicted sales.
- Helps identify future demand trends.

### 4. Smart Inventory Alerts
- Generates low-stock warnings.
- Identifies slow-moving products.
- Provides recommended purchase quantities.
- Helps reduce stock shortages and excess inventory.

---

## 🏗️ System Architecture

The project follows a full-stack architecture consisting of two main components:

```text
NeuroPharm AI
│
├── Backend
│   ├── main.py
│   ├── data_generator.py
│   ├── mock_inventory.json
│   └── historical_sales.json
│
├── Frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AlertsPanel.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── InventoryList.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── dashboard.png
├── .gitignore
└── README.md
```

---

## 🛠️ Technologies Used

### Backend
- **Python:** Core backend programming language.
- **Flask:** Lightweight web framework for building REST APIs.
- **Flask-CORS:** Enables communication between the frontend and backend.
- **JSON:** Stores inventory and historical sales data.
- **Linear Regression:** Used for medicine demand prediction.

### Frontend
- **React.js:** Builds the interactive user interface.
- **Vite:** Provides a fast development environment.
- **JavaScript:** Frontend application logic.
- **CSS:** Custom styling and Glassmorphism design.
- **Recharts:** Creates interactive data visualizations.
- **Lucide React:** Provides modern interface icons.
- **Axios:** Handles HTTP requests between frontend and backend.

---

## 🤖 AI Demand Prediction

NeuroPharm AI uses **Simple Linear Regression** to forecast future medicine demand based on historical sales records.

The prediction model uses the following mathematical equation:

\[
y = mx + b
\]

Where:

- **y:** Predicted sales value.
- **x:** Future month index.
- **m:** Slope representing the sales trend.
- **b:** Intercept of the regression line.

The model analyzes historical sales data stored in:

`backend/historical_sales.json`

The calculated predictions help identify potential changes in medicine demand and support inventory planning.

---

## 📂 Data Sources

The system uses JSON files as lightweight data sources:

| File | Description |
|---|---|
| `mock_inventory.json` | Contains medicine inventory information. |
| `historical_sales.json` | Contains historical medicine sales records. |

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- [Python 3.x](https://www.python.org/)
- [Node.js 18+](https://nodejs.org/)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/moatazahmedkhalifa-sketch/smart-pharmacy-inventory.git
```

Navigate to the project directory:

```bash
cd smart-pharmacy-inventory
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment on Windows:

```bash
.venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install flask flask-cors
```

Start the backend server:

```bash
python main.py
```

The backend API runs at:

`http://localhost:8000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

---

## 💻 Running the Application

To run the complete system:

1. Start the Flask backend.
2. Start the React frontend.
3. Open the frontend URL in your browser.
4. Explore the dashboard, inventory monitor, analytics, and alerts.

**Important:** Both backend and frontend servers must be running for the application to work correctly.

---

## 🎯 Project Objectives

- Improve pharmacy inventory monitoring.
- Reduce the risk of medicine stock shortages.
- Identify slow-moving inventory.
- Analyze historical medicine sales.
- Forecast future medicine demand.
- Support data-driven inventory decisions.

---

## 🔮 Future Improvements

Potential future enhancements include:

- Advanced machine learning forecasting models.
- Real database integration.
- User authentication and role management.
- Automated supplier management.
- Real-time inventory synchronization.
- Cloud deployment and hosting.
- Automated purchase order generation.

---

## 👨‍💻 Author

**Moataz Ahmed Khalifa**

GitHub: [@moatazahmedkhalifa-sketch](https://github.com/moatazahmedkhalifa-sketch)

---

## 📄 License

This project is developed for educational and demonstration purposes.
