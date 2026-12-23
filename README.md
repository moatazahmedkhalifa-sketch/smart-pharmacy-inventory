# NeuroPharm AI: Smart Pharmacy Inventory System

NeuroPharm AI is a modern, full-stack intelligence system designed for pharmacy inventory management. By combining a responsive Glassmorphism React frontend with a Python-based Flask backend and a simple machine learning model (Linear Regression), the application analyzes historical sales data, predicts future product demand, and generates real-time inventory alerts (low-stock and slow-moving items).

## 🚀 Key Features

*   **Executive Dashboard (Overview)**: Real-time KPIs showing unique medicines, low stock alerts, slow-moving items, and AI prediction accuracy.
*   **Inventory Monitor**: Live inventory list showing product name, category, stock level, status, price, and AI-predicted demand.
*   **AI Analytics**: Interactive demand prediction visualization powered by historical sales data and custom linear regression calculations.
*   **Smart Alerts Panel**: Immediate warnings for low-stock items with recommended optimal purchase quantities, and notices for slow-moving stock.
*   **Clean Architecture**: Separation of concerns between a light, fast Python Flask API and a premium React Single Page Application (SPA).

---

## 📸 Project Screenshot

Below is a preview of the main dashboard running locally:

![NeuroPharm AI Dashboard](dashboard.png)

---

## 🛠️ System Architecture & Tech Stack

### Backend (Python/Flask)
*   **Flask & Flask-CORS**: Web framework and Cross-Origin Resource Sharing enablement for React integration.
*   **Simple Linear Regression**: Hand-coded mathematical model mapping month indices to sales figures for custom inventory demand prediction.
*   **JSON Database**: Lightweight mock data source containing current inventory status (`mock_inventory.json`) and historical records (`historical_sales.json`).

### Frontend (React/Vite)
*   **Vite**: Extremely fast build tool and development server.
*   **Tailwind CSS / Custom Glassmorphism Styling**: Sleek, modern, semi-transparent frosted glass UI with smooth micro-animations.
*   **Recharts**: Responsive chart libraries for displaying historical vs. predicted sales.
*   **Lucide React**: Clean and modern icon pack.
*   **Axios**: Promise-based HTTP client for API requests.

---

## ⚙️ Installation & Setup

### Prerequisites
*   [Python 3.x](https://www.python.org/)
*   [Node.js (v18+) and npm](https://nodejs.org/)

### 1. Backend Setup
Navigate to the `backend` directory, set up your environment, install dependencies, and start the server:

```bash
cd backend

# Create a virtual environment (optional but recommended)
python -m venv venv
# Activate virtual environment:
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install Flask and dependencies
pip install flask flask-cors

# Run the Flask app
python main.py
```
The backend API will run on `http://localhost:8000`.

### 2. Frontend Setup
Navigate to the `frontend` directory, install package dependencies, and run the development server:

```bash
cd ../frontend

# Install node packages
npm install

# Run the local Vite dev server
npm run dev
```
The React frontend will be available at `http://localhost:5173`.

---

## 📈 AI Demand Prediction logic
The backend uses **Simple Linear Regression** to forecast future sales:
$$\text{Prediction} = m \cdot x + b$$
Where:
*   $x$ represents the future month index.
*   $m$ is the slope indicating sales trend direction.
*   $b$ is the intercept.
These values are computed programmatically on server startup for each medicine using historical sales data (`historical_sales.json`).
