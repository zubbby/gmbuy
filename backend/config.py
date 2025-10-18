"""
Centralized Configuration File for Remigram Stores Backend
Edit these values to customize your store
"""

CONFIG = {
    "SITE_NAME": "GM-Buy",
    "COMPANY_EMAIL": "support@gmbuy.com",
    "COMPANY_PHONE": "+2349000000000",
    "COMPANY_ADDRESS": "Lagos, Nigeria",
    "FRONTEND_URL": "http://localhost:3000",
    "BACKEND_API_BASE_URL": "http://localhost:8000",
    "COPYRIGHT_YEAR": "2025",

    # Currency Settings
    "DEFAULT_CURRENCY": "NGN",
    "SUPPORTED_CURRENCIES": ["NGN", "USD", "EUR", "GBP"],
    "CURRENCY_SYMBOLS": {
        "NGN": "₦",
        "USD": "$",
        "EUR": "€",
        "GBP": "£"
    },

    # Flash Sale Settings
    "FLASH_SALE_ENABLED": True,
    "FLASH_SALE_AUTO_CLEANUP_HOURS": 1,  # Hours after sale ends to remove expired sales
    "EMAIL_BACKEND": "django.core.mail.backends.smtp.EmailBackend",
    "EMAIL_HOST": "smtp.gmail.com",
    "EMAIL_PORT": 587,
    "EMAIL_USE_TLS": True,
    
    # Paystack Settings
    "PAYSTACK_PUBLIC_KEY": "",  # Set in .env
    "PAYSTACK_SECRET_KEY": "",  # Set in .env
    "PAYSTACK_CALLBACK_URL": "http://localhost:3000/payment/callback",
}
