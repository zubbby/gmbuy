# Installation Guide - Remigram Stores

This guide will walk you through setting up the Remigram Stores e-commerce platform from scratch.

## Prerequisites Checklist

Before you begin, ensure you have the following installed:

- [ ] Python 3.8 or higher
- [ ] Node.js 16 or higher
- [ ] MySQL 8.0 or higher
- [ ] Git (optional, for version control)
- [ ] A code editor (VS Code recommended)

## Step-by-Step Installation

### Step 1: Download/Clone the Project

```bash
# If using Git
git clone <repository-url>
cd GM

# Or simply download and extract the ZIP file
```

### Step 2: MySQL Database Setup

1. **Open MySQL Command Line or MySQL Workbench**

2. **Create the database:**
   ```sql
   CREATE DATABASE remigram_stores CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

3. **Create a database user (optional but recommended):**
   ```sql
   CREATE USER 'remigram_user'@'localhost' IDENTIFIED BY 'your_secure_password';
   GRANT ALL PRIVILEGES ON remigram_stores.* TO 'remigram_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

### Step 3: Backend Setup

1. **Open a terminal/command prompt and navigate to the backend folder:**
   ```bash
   cd backend
   ```

2. **Create a Python virtual environment:**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # Linux/Mac
   python3 -m venv venv
   source venv/bin/activate
   ```

   You should see `(venv)` in your terminal prompt.

3. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create environment file:**
   ```bash
   # Windows
   copy .env.example .env

   # Linux/Mac
   cp .env.example .env
   ```

5. **Edit the `.env` file with your settings:**

   Open `.env` in a text editor and update:

   ```env
   # Database Configuration
   DB_NAME=remigram_stores
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_HOST=localhost
   DB_PORT=3306

   # Django Secret Key (generate a secure random string)
   SECRET_KEY=your-secret-key-here-make-it-long-and-random

   # Debug Mode
   DEBUG=True

   # Allowed Hosts
   ALLOWED_HOSTS=localhost,127.0.0.1

   # CORS Origins
   CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

   # Email Configuration (Gmail example)
   EMAIL_HOST_USER=your-email@gmail.com
   EMAIL_HOST_PASSWORD=your-gmail-app-password

   # Paystack API Keys (get from https://dashboard.paystack.com/)
   PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
   PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxx

   # JWT Settings
   JWT_ACCESS_TOKEN_LIFETIME=60
   JWT_REFRESH_TOKEN_LIFETIME=1440
   ```

   **Note**: To generate a Django SECRET_KEY, run:
   ```bash
   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```

6. **Run database migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. **Create a superuser (admin account):**
   ```bash
   python manage.py createsuperuser
   ```

   Follow the prompts to create your admin account.

8. **Start the backend server:**
   ```bash
   python manage.py runserver
   ```

   The backend should now be running at `http://localhost:8000`

   Test by visiting: `http://localhost:8000/admin` (you should see the Django admin login)

### Step 4: Frontend Setup

1. **Open a NEW terminal/command prompt** (keep the backend running)

2. **Navigate to the frontend folder:**
   ```bash
   cd frontend
   ```

3. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

   This may take a few minutes.

4. **Create environment file:**
   ```bash
   # Windows
   copy .env.example .env

   # Linux/Mac
   cp .env.example .env
   ```

5. **Edit the `.env` file:**

   Open `.env` in a text editor:

   ```env
   # Backend API URL
   REACT_APP_API_URL=http://localhost:8000/api

   # Paystack Public Key (same as backend)
   REACT_APP_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
   ```

6. **Start the frontend development server:**
   ```bash
   npm start
   ```

   The frontend should automatically open in your browser at `http://localhost:3000`

### Step 5: Initial Configuration

1. **Access Django Admin Panel:**
   - Go to `http://localhost:8000/admin`
   - Login with the superuser credentials you created
   - This is where you'll manage products, categories, orders, etc.

2. **Create Categories:**
   - In Django admin, go to "Categories"
   - Click "Add Category"
   - Create some categories (e.g., Electronics, Fashion, Home & Garden)

3. **Add Products:**
   - In Django admin, go to "Products"
   - Click "Add Product"
   - Fill in product details, upload images
   - Mark some products as "Featured" to show on homepage

4. **Test the Frontend:**
   - Visit `http://localhost:3000`
   - Register a new user account
   - Browse products
   - Add items to cart
   - Test the checkout process

## Common Issues and Solutions

### Issue: "Access denied for user" (MySQL)

**Solution**: Check your MySQL credentials in `.env` file. Make sure the password is correct.

### Issue: "Port 8000 is already in use"

**Solution**: Another process is using port 8000. Either:
- Kill that process, or
- Run Django on a different port: `python manage.py runserver 8001`

### Issue: "Module not found" errors

**Solution**: Make sure you activated the virtual environment and installed all dependencies:
```bash
# Activate venv first
pip install -r requirements.txt
```

### Issue: Frontend cannot connect to backend

**Solution**: 
- Ensure backend is running on port 8000
- Check CORS settings in `backend/ecommerce/settings.py`
- Verify `REACT_APP_API_URL` in frontend `.env` file

### Issue: Paystack not working

**Solution**:
- Verify you have valid Paystack API keys
- For testing, ensure you're using TEST keys (pk_test_... and sk_test_...)
- Check that keys are correctly set in both backend and frontend `.env` files

## Email Setup (Gmail)

To enable email notifications:

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Generate an App Password:
   - Go to Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
   - Copy the 16-character password
4. Add to backend `.env`:
   ```env
   EMAIL_HOST_USER=your-email@gmail.com
   EMAIL_HOST_PASSWORD=xxxx-xxxx-xxxx-xxxx
   ```

## Paystack Setup

1. Create a Paystack account at https://paystack.com
2. Go to Settings → API Keys & Webhooks
3. Copy your TEST keys (for development)
4. Add to `.env` files in both backend and frontend
5. For production, use LIVE keys

## Testing Payment

Use these Paystack test cards:

- **Successful Transaction:**
  - Card: 4084084084084081
  - CVV: 408
  - Expiry: Any future date
  - PIN: 0000
  - OTP: 123456

- **Failed Transaction:**
  - Card: 4084080000000409

## Next Steps

1. ✅ Add more products and categories through Django admin
2. ✅ Customize site name and branding in config files
3. ✅ Test all features (registration, checkout, payment)
4. ✅ Customize colors and styling in `frontend/tailwind.config.js`
5. ✅ Deploy to production when ready

## Getting Help

If you encounter any issues not covered here:

1. Check the main README.md file
2. Review Django and React error messages carefully
3. Ensure all prerequisites are correctly installed
4. Verify all environment variables are set correctly

## Production Deployment Checklist

Before deploying to production:

- [ ] Set `DEBUG=False` in backend `.env`
- [ ] Update `ALLOWED_HOSTS` with your domain
- [ ] Use LIVE Paystack keys (not TEST keys)
- [ ] Set up proper database backups
- [ ] Use HTTPS for both frontend and backend
- [ ] Set secure SECRET_KEY
- [ ] Configure proper email settings
- [ ] Test all functionality thoroughly

---

**Congratulations!** Your e-commerce platform should now be up and running. 🎉
