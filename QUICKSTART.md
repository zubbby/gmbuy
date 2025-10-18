# Quick Start Guide - Remigram Stores

Get your e-commerce platform running in 5 minutes!

## 🚀 Quick Setup

### 1. Database Setup (2 minutes)

```sql
-- Create database in MySQL
CREATE DATABASE remigram_stores CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend Setup (2 minutes)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
copy .env.example .env  # Windows
# cp .env.example .env  # Mac/Linux

# Edit .env with your MySQL password

# Run migrations
python manage.py migrate

# Create admin user
python manage.py createsuperuser

# Start server
python manage.py runserver
```

### 3. Frontend Setup (1 minute)

Open a NEW terminal:

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env  # Windows
# cp .env.example .env  # Mac/Linux

# Start server
npm start
```

## ✅ Verify Installation

1. **Backend**: Visit http://localhost:8000/admin
2. **Frontend**: Visit http://localhost:3000
3. **API**: Visit http://localhost:8000/api/products/

## 📝 First Steps

1. **Login to Admin Panel** (http://localhost:8000/admin)
2. **Create Categories**: Add product categories
3. **Add Products**: Create your first products
4. **Upload Images**: Add product images
5. **Test Frontend**: Browse products at http://localhost:3000

## 🎯 Essential Configuration

### Update Site Information

**Backend** (`backend/config.py`):
```python
CONFIG = {
    "SITE_NAME": "Your Store Name",
    "COMPANY_EMAIL": "your-email@domain.com",
    "COMPANY_PHONE": "+234XXXXXXXXXX",
    "COMPANY_ADDRESS": "Your Address",
    ...
}
```

**Frontend** (`frontend/src/config.js`):
```javascript
export const CONFIG = {
  SITE_NAME: "Your Store Name",
  COMPANY_EMAIL: "your-email@domain.com",
  ...
}
```

### Setup Paystack (Optional, for payments)

1. Sign up at https://paystack.com
2. Get your TEST API keys
3. Add to `.env` files:

**Backend `.env`:**
```env
PAYSTACK_PUBLIC_KEY=pk_test_xxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxx
```

**Frontend `.env`:**
```env
REACT_APP_PAYSTACK_PUBLIC_KEY=pk_test_xxxxx
```

## 🛍️ Test the Platform

1. **Register Account**: Create a customer account
2. **Browse Products**: View product listings
3. **Add to Cart**: Add items to shopping cart
4. **Checkout**: Complete the checkout process
5. **Payment**: Test payment with Paystack test cards

### Paystack Test Card
```
Card: 4084084084084081
CVV: 408
Expiry: 12/25
PIN: 0000
OTP: 123456
```

## 📊 Admin Features

As admin (staff user), you can:
- ✅ Add/Edit/Delete products
- ✅ Manage categories
- ✅ View and update orders
- ✅ Manage customers
- ✅ Track inventory

Access admin panel: http://localhost:8000/admin

## 🎨 Customize Design

Colors and styling can be customized in:
- `frontend/tailwind.config.js` - Color scheme
- `frontend/src/index.css` - Global styles

## 📱 Features Overview

### Customer Features
- User registration & login
- Product browsing with search/filter
- Shopping cart
- Secure checkout
- Paystack payment integration
- Order tracking
- Product reviews
- Profile management

### Admin Features
- Product management (CRUD)
- Category management
- Order management
- Stock tracking
- Customer management
- Email notifications

## 🔧 Troubleshooting

### Backend won't start?
- Check MySQL is running
- Verify credentials in `.env`
- Ensure virtual environment is activated

### Frontend won't start?
- Run `npm install` again
- Check Node.js version (16+)
- Clear node_modules: `rm -rf node_modules && npm install`

### Can't login?
- Verify superuser was created
- Check credentials
- Clear browser cache

### Products not showing?
- Add products through admin panel
- Ensure products are marked as "active"
- Check product has images uploaded

## 📚 Next Steps

1. ✅ Read full [README.md](README.md) for detailed documentation
2. ✅ Check [INSTALLATION.md](INSTALLATION.md) for complete setup guide
3. ✅ Customize branding and colors
4. ✅ Add your products and categories
5. ✅ Configure email notifications
6. ✅ Setup Paystack for payments
7. ✅ Deploy to production

## 🆘 Need Help?

- **Documentation**: Check README.md and INSTALLATION.md
- **Email**: support@remigramstores.com
- **Issues**: Review error messages in terminal/console

## 🚢 Ready for Production?

See deployment instructions in README.md

---

**Happy Selling! 🎉**
