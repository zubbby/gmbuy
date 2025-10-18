import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { currencyAPI, settingsAPI } from '../services/api';

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState({
    code: 'NGN',
    symbol: '₦',
    rate: 1,
  });
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, user } = useAuth();

  // Fallback currency data when API is not available
  const fallbackCurrencies = [
    {
      code: 'NGN',
      name: 'Nigerian Naira',
      symbol: '₦',
      rate: 1.0,
      is_active: true,
      is_base_currency: true,
    },
    {
      code: 'USD',
      name: 'US Dollar',
      symbol: '$',
      rate: 150.0, // 1 USD = 150 NGN
      is_active: true,
      is_base_currency: false,
    },
    {
      code: 'EUR',
      name: 'Euro',
      symbol: '€',
      rate: 165.0, // 1 EUR = 165 NGN
      is_active: true,
      is_base_currency: false,
    },
    {
      code: 'GBP',
      name: 'British Pound',
      symbol: '£',
      rate: 190.0, // 1 GBP = 190 NGN
      is_active: true,
      is_base_currency: false,
    },
  ];

  useEffect(() => {
    const fetchCurrenciesAndUserSettings = async () => {
      try {
        // Fetch currencies first
        let currenciesData = [];
        try {
          const currenciesResponse = await currencyAPI.getAll();
          currenciesData = Array.isArray(currenciesResponse.data) ? currenciesResponse.data : [];

          // Normalize currency data structure
          currenciesData = currenciesData.map(curr => ({
            ...curr,
            rate: curr.rate || curr.exchange_rate || 1, // Handle both property names
          }));

          setCurrencies(currenciesData);
          console.log('CurrencyContext - API currencies loaded:', currenciesData);
          console.log('CurrencyContext - API currencies length:', currenciesData.length);
        } catch (apiError) {
          // Use fallback data if API is not available
          currenciesData = fallbackCurrencies;
          setCurrencies(currenciesData);
          console.log('Using fallback currencies - API not available');
          console.log('CurrencyContext - fallback currencies:', fallbackCurrencies);
        }

        // Set default currency based on user authentication status
        const savedCurrency = localStorage.getItem('userCurrency');

        if (isAuthenticated && user) {
          // Try to fetch user's currency preference from their settings
          try {
            const settingsResponse = await settingsAPI.get();
            const settingsData = settingsResponse.data;
            const userCurrencyCode = settingsData.currency;

            // Find the user's preferred currency
            const userCurrency = Array.isArray(currenciesData) ? currenciesData.find(c => c.code === userCurrencyCode) : null;
            if (userCurrency) {
              // Ensure currency object has required properties
              const normalizedCurrency = {
                code: userCurrency.code,
                symbol: userCurrency.symbol,
                rate: userCurrency.rate || 1,
              };
              setCurrency(normalizedCurrency);
              localStorage.setItem('userCurrency', JSON.stringify(normalizedCurrency));
              setLoading(false);
              return;
            }
          } catch (error) {
            console.error('Error fetching user settings:', error);
          }
        }

        // Fallback to saved currency or default logic
        if (savedCurrency) {
          setCurrency(JSON.parse(savedCurrency));
        } else {
          // Find base currency from API response or fallback, or use first available currency
          const baseCurrency = Array.isArray(currenciesData) ? currenciesData.find(c => c.is_base_currency) || currenciesData[0] : fallbackCurrencies[0];
          if (baseCurrency) {
            // Ensure currency object has required properties
            const normalizedCurrency = {
              code: baseCurrency.code,
              symbol: baseCurrency.symbol,
              rate: baseCurrency.rate || 1,
            };
            setCurrency(normalizedCurrency);
          }
        }
      } catch (error) {
        // Use fallback data if API fails completely
        console.error('Error fetching currencies, using fallback:', error);
        setCurrencies(fallbackCurrencies);
        setCurrency(fallbackCurrencies[0]); // Default to NGN
      } finally {
        setLoading(false);
        console.log('CurrencyContext - Final currencies state:', currencies);
        console.log('CurrencyContext - Final currencies length:', currencies.length);
      }
    };

    fetchCurrenciesAndUserSettings();
  }, [isAuthenticated, user]);

  const updateCurrency = async (newCurrency) => {
    // Ensure currency object has required properties
    const normalizedCurrency = {
      code: newCurrency.code,
      symbol: newCurrency.symbol,
      rate: newCurrency.rate || 1,
    };

    setCurrency(normalizedCurrency);
    localStorage.setItem('userCurrency', JSON.stringify(normalizedCurrency));

    // If user is authenticated, save to their settings
    if (isAuthenticated && user) {
      try {
        await settingsAPI.update({
          currency: normalizedCurrency.code,
        });
      } catch (error) {
        console.error('Error saving currency preference:', error);
      }
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, currencies, updateCurrency, loading }}>
      {children}
    </CurrencyContext.Provider>
  );
};
