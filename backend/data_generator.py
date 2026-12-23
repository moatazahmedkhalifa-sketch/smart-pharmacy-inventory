import json
import random
from datetime import datetime, timedelta

def generate_mock_data():
    medicines = [
        {"id": 1, "name": "Paracetamol 500mg", "price": 2.50, "category": "Painkiller", "unit": "Box"},
        {"id": 2, "name": "Amoxicillin 250mg", "price": 5.00, "category": "Antibiotic", "unit": "Box"},
        {"id": 3, "name": "Ibuprofen 400mg", "price": 3.20, "category": "Painkiller", "unit": "Box"},
        {"id": 4, "name": "Omeprazole 20mg", "price": 8.50, "category": "Antacid", "unit": "Box"},
        {"id": 5, "name": "Cetirizine 10mg", "price": 4.00, "category": "Antihistamine", "unit": "Box"},
        {"id": 6, "name": "Metformin 500mg", "price": 6.00, "category": "Antidiabetic", "unit": "Box"},
        {"id": 7, "name": "Aspirin 75mg", "price": 1.50, "category": "Blood Thinner", "unit": "Box"},
        {"id": 8, "name": "Vitamin C 1000mg", "price": 7.00, "category": "Supplement", "unit": "Bottle"},
        {"id": 9, "name": "Cough Syrup", "price": 5.50, "category": "Syrup", "unit": "Bottle"},
        {"id": 10, "name": "Bandages", "price": 2.00, "category": "First Aid", "unit": "Pack"}
    ]
    
    inventory = []
    historical_data = []
    
    for med in medicines:
        stock = random.randint(5, 150)
        low_stock_threshold = 25
        
        base_demand = random.randint(10, 80)
        past_sales = []
        for month in range(12):
            noise = random.uniform(0.8, 1.2)
            sales = int(base_demand * noise)
            past_sales.append(sales)
            historical_data.append({
                "med_id": med["id"],
                "month_index": month,
                "sales": sales
            })
            
        avg_sales = sum(past_sales) / len(past_sales)
        predicted_demand = int(avg_sales * random.uniform(0.9, 1.1))
        
        status = "In Stock"
        if stock <= low_stock_threshold:
            status = "Low Stock"
        elif stock > predicted_demand * 3 and avg_sales < 15:
            status = "Slow-Moving"
            
        med_entry = {
            **med,
            "stock": stock,
            "low_stock_threshold": low_stock_threshold,
            "past_sales": past_sales[-6:], 
            "predicted_demand": predicted_demand,
            "status": status,
            "optimal_purchase": max(0, predicted_demand + low_stock_threshold - stock)
        }
        inventory.append(med_entry)
        
    with open("mock_inventory.json", "w") as f:
        json.dump(inventory, f, indent=4)
        
    with open("historical_sales.json", "w") as f:
        json.dump(historical_data, f, indent=4)
        
    print("Mock data generated successfully!")

if __name__ == "__main__":
    generate_mock_data()
