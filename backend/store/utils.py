import requests
from decouple import config


def verify_paystack_payment(reference):
    """
    Verify a payment with Paystack
    """
    secret_key = config('PAYSTACK_SECRET_KEY', default='')
    
    if not secret_key:
        return {'status': False, 'message': 'Paystack secret key not configured'}
    
    url = f'https://api.paystack.co/transaction/verify/{reference}'
    headers = {
        'Authorization': f'Bearer {secret_key}',
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        data = response.json()
        
        return {
            'status': data.get('status'),
            'data': data.get('data', {})
        }
    except requests.exceptions.RequestException as e:
        return {
            'status': False,
            'message': str(e)
        }


def initialize_paystack_payment(email, amount, order_number):
    """
    Initialize a payment with Paystack
    Returns payment URL and reference
    """
    secret_key = config('PAYSTACK_SECRET_KEY', default='')
    
    if not secret_key:
        return {'status': False, 'message': 'Paystack secret key not configured'}
    
    url = 'https://api.paystack.co/transaction/initialize'
    headers = {
        'Authorization': f'Bearer {secret_key}',
        'Content-Type': 'application/json'
    }
    
    # Convert amount to kobo (Paystack uses kobo)
    amount_in_kobo = int(float(amount) * 100)
    
    payload = {
        'email': email,
        'amount': amount_in_kobo,
        'reference': order_number,
        'callback_url': config('PAYSTACK_CALLBACK_URL', default='http://localhost:3000/payment/callback')
    }
    
    try:
        response = requests.post(url, json=payload, headers=headers)
        response.raise_for_status()
        data = response.json()
        
        return {
            'status': data.get('status'),
            'authorization_url': data.get('data', {}).get('authorization_url'),
            'access_code': data.get('data', {}).get('access_code'),
            'reference': data.get('data', {}).get('reference')
        }
    except requests.exceptions.RequestException as e:
        return {
            'status': False,
            'message': str(e)
        }
