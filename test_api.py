import requests
import json

# Test the API endpoints
base_url = "http://127.0.0.1:8000/api"

def test_endpoint(endpoint, description):
    try:
        response = requests.get(f"{base_url}{endpoint}")
        print(f"\n{description}:")
        print(f"  Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"  Data type: {type(data)}")
            if isinstance(data, list):
                print(f"  Items count: {len(data)}")
                if len(data) > 0:
                    print(f"  First item keys: {list(data[0].keys()) if data else 'No data'}")
            elif isinstance(data, dict):
                print(f"  Keys: {list(data.keys())}")
                if 'results' in data:
                    results = data['results']
                    print(f"  Results count: {len(results)}")
                    if len(results) > 0:
                        print(f"  First result keys: {list(results[0].keys())}")
        else:
            print(f"  Error: {response.text}")
    except Exception as e:
        print(f"  Exception: {e}")

# Test key endpoints
test_endpoint("/products/?featured=true", "Featured Products")
test_endpoint("/products/", "All Products")
test_endpoint("/shop/currencies/", "Currencies")
test_endpoint("/categories/", "Categories")
