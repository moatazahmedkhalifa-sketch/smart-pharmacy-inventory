from flask import Flask, jsonify
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Load data at startup
try:
    with open("mock_inventory.json", "r") as f:
        inventory_data = json.load(f)
except Exception as e:
    print("Warning: Could not load mock_inventory.json", e)
    inventory_data = []

def simple_linear_regression(x, y):
    n = len(x)
    if n == 0: return 0, 0
    sum_x = sum(x)
    sum_y = sum(y)
    sum_x_sq = sum(xi * xi for xi in x)
    sum_xy = sum(xi * yi for xi, yi in zip(x, y))
    
    denominator = (n * sum_x_sq - sum_x * sum_x)
    if denominator == 0:
        return 0, 0
    m = (n * sum_xy - sum_x * sum_y) / denominator
    b = (sum_y - m * sum_x) / n
    return m, b

# Load historical data and train simple models
models = {}
try:
    with open("historical_sales.json", "r") as f:
        hist_data = json.load(f)
        
    # Group by med_id
    grouped = {}
    for entry in hist_data:
        mid = entry["med_id"]
        if mid not in grouped:
            grouped[mid] = {"x": [], "y": []}
        grouped[mid]["x"].append(entry["month_index"])
        grouped[mid]["y"].append(entry["sales"])
        
    for mid, data in grouped.items():
        m, b = simple_linear_regression(data["x"], data["y"])
        models[mid] = {"m": m, "b": b}
except Exception as e:
    print("Warning: Could not train simple models", e)

@app.route("/", methods=['GET'])
def read_root():
    return jsonify({"status": "AI Smart Pharmacy Backend is running."})

@app.route("/api/inventory", methods=['GET'])
def get_inventory():
    return jsonify(inventory_data)

@app.route("/api/dashboard-stats", methods=['GET'])
def get_dashboard_stats():
    total_items = len(inventory_data)
    total_value = sum(item["price"] * item["stock"] for item in inventory_data)
    low_stock_count = sum(1 for item in inventory_data if item["status"] == "Low Stock")
    slow_moving_count = sum(1 for item in inventory_data if item["status"] == "Slow-Moving")
    
    return jsonify({
        "totalItems": total_items,
        "totalValue": round(total_value, 2),
        "lowStockAlerts": low_stock_count,
        "slowMovingAlerts": slow_moving_count,
        "aiEfficiencyScore": 94,
    })

@app.route("/api/predict/<int:med_id>", methods=['GET'])
def predict_demand(med_id):
    if med_id in models:
        m = models[med_id]["m"]
        b = models[med_id]["b"]
        prediction = m * 12 + b
        return jsonify({"med_id": med_id, "predicted_sales": max(0, int(prediction))})
    
    item = next((item for item in inventory_data if item["id"] == med_id), None)
    if item:
        return jsonify({"med_id": med_id, "predicted_sales": item["predicted_demand"]})
    return jsonify({"error": "Item not found"}), 404

@app.route("/api/alerts", methods=['GET'])
def get_alerts():
    alerts = []
    for item in inventory_data:
        if item["status"] == "Low Stock":
            alerts.append({
                "id": f"low_{item['id']}",
                "type": "warning",
                "message": f"{item['name']} is running low (Stock: {item['stock']}). Optimal reorder: {item['optimal_purchase']} units.",
                "med_id": item['id']
            })
        elif item["status"] == "Slow-Moving":
            alerts.append({
                "id": f"slow_{item['id']}",
                "type": "info",
                "message": f"{item['name']} is slow-moving. Consider a discount or halting orders.",
                "med_id": item['id']
            })
    return jsonify(alerts)

if __name__ == "__main__":
    app.run(port=8000, debug=True)
