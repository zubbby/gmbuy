/**
 * Centralized Configuration File for Remigram Stores Frontend
 * Edit these values to customize your store
 */

export const CONFIG = {
  SITE_NAME: "GM-Buy",
  COMPANY_EMAIL: "support@gmbuy.com",
  COMPANY_PHONE: "+2349000000000",
  COMPANY_ADDRESS: "Lagos, Nigeria",
  FRONTEND_URL: "https://gmbuy.onrender.com",
  // Use import.meta.env for Vite environment variables

  // Logo Configuration
  LOGO_PATH: "/logo.svg",

  // Paystack Configuration
  PAYSTACK_PUBLIC_KEY: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || "",

  // Currency Configuration (rates will be fetched from backend API)
  DEFAULT_CURRENCY: "NGN",
  SUPPORTED_CURRENCIES: ["NGN", "USD", "EUR", "GBP"],
  CURRENCY_SYMBOLS: {
    NGN: "₦",
    USD: "$",
    EUR: "€",
    GBP: "£"
  },
  // Exchange rates will be fetched from backend API at /api/currencies/

  // Flash Sale Configuration
  FLASH_SALE_ENABLED: true,
  PRODUCTS_PER_PAGE: 12,

  // Social Media Links (optional)
  SOCIAL_MEDIA: {
    facebook: "https://facebook.com/gmbuy",
    twitter: "https://twitter.com/gmbuy",
    instagram: "https://instagram.com/gmbuy",
    linkedin: "https://linkedin.com/company/gmbuy"
  }
};
