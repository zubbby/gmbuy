# Remigram Stores - Full-Stack E-Commerce Platform

A modern, scalable e-commerce platform built with React and Django REST Framework. This platform features JWT authentication, Paystack payment integration, and a clean, responsive design.

## 🧱 Tech Stack

- **Frontend**: React 18 + Tailwind CSS
- **Backend**: Django 4.2 + Django REST Framework
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: Paystack Integration
- **Icons**: Lucide React
- **Notifications**: React Toastify

## 📁 Project Structure

```
GM/
├── backend/                 # Django backend
│   ├── ecommerce/          # Django project settings
│   ├── store/              # Main app with models, views, serializers
│   ├── config.py           # Centralized configuration
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
│
└── frontend/               # React frontend
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── pages/          # Page components
    │   ├── context/        # React Context (Auth, Cart)
    │   ├── services/       # API services
    │   └── config.js       # Centralized configuration
    ├── public/
    └── package.json
```

## ⚙️ Configuration System

Both frontend and backend have centralized configuration files that allow you to easily customize your store settings:

### Backend (`backend/config.py`)
```python
CONFIG = {
    "SITE_NAME": "Remigram Stores",
    "COMPANY_EMAIL": "support@remigramstores.com",
    "COMPANY_PHONE": "+2349000000000",
    "COMPANY_ADDRESS": "Lagos, Nigeria",
    ...
}
```

### Frontend (`frontend/src/config.js`)
```javascript
export const CONFIG = {
  SITE_NAME: "Remigram Stores",
  COMPANY_EMAIL: "support@remigramstores.com",
  COMPANY_PHONE: "+2349000000000",
  ...
}
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- MySQL 8.0+
- Git

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # Linux/Mac
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update the values in `.env`:
   ```env
   DB_NAME=remigram_stores
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   SECRET_KEY=your-secret-key
   PAYSTACK_PUBLIC_KEY=pk_test_xxx
   PAYSTACK_SECRET_KEY=sk_test_xxx
   EMAIL_HOST_USER=your-email@gmail.com
   EMAIL_HOST_PASSWORD=your-app-password
   ```

5. **Create MySQL database**
   ```sql
   CREATE DATABASE remigram_stores CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

6. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. **Create superuser (admin)**
   ```bash
   python manage.py createsuperuser
   ```

8. **Run development server**
   ```bash
   python manage.py runserver
   ```

   Backend will be available at `http://localhost:8000`
   Admin panel at `http://localhost:8000/admin`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update the values:
   ```env
   REACT_APP_API_URL=http://localhost:8000/api
   REACT_APP_PAYSTACK_PUBLIC_KEY=pk_test_xxx
   ```

4. **Run development server**
   ```bash
   npm start
   ```

   Frontend will be available at `http://localhost:3000`

## 🛒 Core Features

### Customer Features
- ✅ User registration and JWT authentication
- ✅ Browse products with search and filters
- ✅ Product detail pages with reviews and ratings
- ✅ Shopping cart management
- ✅ Secure checkout process
- ✅ Paystack payment integration
- ✅ Order tracking and history
- ✅ User profile management
- ✅ Responsive mobile-first design

### Admin Features (Staff Users Only)
- ✅ Product management (CRUD operations)
- ✅ Category management
- ✅ Order management and status updates
- ✅ Stock level tracking
- ✅ Customer management
- ✅ Multiple product images upload

### Technical Features
- ✅ JWT token authentication with auto-refresh
- ✅ RESTful API architecture
- ✅ Centralized configuration
- ✅ Email notifications
- ✅ Pagination
- ✅ Search and filtering
- ✅ Error handling and validation
- ✅ Toast notifications

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login (get JWT tokens)
- `POST /api/auth/refresh/` - Refresh access token
- `GET /api/auth/user/` - Get current user

### Products
- `GET /api/products/` - List all products (with filters)
- `GET /api/products/:slug/` - Get product details
- `POST /api/products/` - Create product (admin only)
- `PATCH /api/products/:slug/` - Update product (admin only)
- `DELETE /api/products/:slug/` - Delete product (admin only)
- `POST /api/products/:slug/add_review/` - Add product review

### Categories
- `GET /api/categories/` - List all categories
- `GET /api/categories/:slug/` - Get category details
- `POST /api/categories/` - Create category (admin only)

### Cart
- `GET /api/cart/` - Get user's cart
- `POST /api/cart/add_item/` - Add item to cart
- `POST /api/cart/update_item/` - Update cart item quantity
- `POST /api/cart/remove_item/` - Remove item from cart
- `POST /api/cart/clear/` - Clear entire cart

### Orders
- `GET /api/orders/` - List user's orders
- `GET /api/orders/:id/` - Get order details
- `POST /api/orders/` - Create new order
- `POST /api/orders/:id/update_status/` - Update order status (admin)
- `POST /api/orders/:id/verify_payment/` - Verify payment

### Profile
- `GET /api/profiles/me/` - Get current user's profile
- `PATCH /api/profiles/me/` - Update user profile

## 💳 Payment Integration

This platform uses **Paystack** for payment processing:

1. Get your API keys from [Paystack Dashboard](https://dashboard.paystack.com/)
2. Add keys to `.env` files (both backend and frontend)
3. For testing, use Paystack test cards:
   - Card: 4084084084084081
   - CVV: Any 3 digits
   - Expiry: Any future date
   - PIN: 0000
   - OTP: 123456

## 📧 Email Configuration

For email notifications (Gmail example):

1. Enable 2-Factor Authentication on your Gmail
2. Generate an App Password
3. Add credentials to backend `.env`:
   ```env
   EMAIL_HOST_USER=your-email@gmail.com
   EMAIL_HOST_PASSWORD=your-16-char-app-password
   ```

## 🎨 Customization

### Change Site Name and Branding

1. **Backend**: Edit `backend/config.py`
2. **Frontend**: Edit `frontend/src/config.js`
3. Update both files with your store name, contact info, etc.

### Change Colors

Edit `frontend/tailwind.config.js` to customize the color scheme.

## 🚢 Deployment

### Backend Deployment

1. Set `DEBUG=False` in production
2. Update `ALLOWED_HOSTS` with your domain
3. Collect static files: `python manage.py collectstatic`
4. Use a production server (Gunicorn, uWSGI)
5. Set up reverse proxy (Nginx)

### Frontend Deployment

1. Build production bundle: `npm run build`
2. Deploy `build` folder to your hosting
3. Update API URL in `.env` to production backend URL

### Recommended Hosting
- **Backend**: DigitalOcean, AWS, Heroku, Railway
- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront
- **Database**: Managed MySQL (AWS RDS, DigitalOcean Managed Database)

## 🔒 Security Considerations

- Always use HTTPS in production
- Keep SECRET_KEY secure and never commit it
- Use strong passwords for database and admin accounts
- Regularly update dependencies
- Enable CORS only for trusted domains
- Use environment variables for sensitive data

## 📝 License

This project is open source and available under the MIT License.

## 👥 Support

For questions or support, contact:
- Email: support@remigramstores.com
- Phone: +2349000000000

## 🎯 Future Enhancements

- [ ] Wishlist functionality
- [ ] Product comparison
- [ ] Advanced search with Elasticsearch
- [ ] Real-time notifications with WebSockets
- [ ] Multi-vendor support
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Inventory forecasting
- [ ] Discount codes and coupons
- [ ] Social media integration

---

**Built with ❤️ for modern e-commerce**
