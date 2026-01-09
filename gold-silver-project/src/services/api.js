import axios from 'axios';
import { CONFIG } from '../config';
import { getMockCurrentPrices, getMockHistory } from './mockData';

// Headers for GoldAPI.io
const getHeaders = () => ({
    'x-access-token': CONFIG.API_KEY,
    'Content-Type': 'application/json'
});

export const fetchLivePrices = async (city) => {
    if (CONFIG.USE_MOCK || !CONFIG.API_KEY) {
        console.warn('Using Mock Data (No API Key or USE_MOCK=true)');
        return getMockCurrentPrices(city);
    }

    try {
        // Example call for GoldAPI.io: GET /XAU/INR
        // Note: Many APIs like goldapi.io might not support City-level granularity in their free/basic tier
        // We will fetch the National Rate (INR) and apply a small simulated "city premium" 
        // unless the API specificially supports city params.

        const goldReq = axios.get(`${CONFIG.BASE_URL}/XAU/INR`, { headers: getHeaders() });
        const silverReq = axios.get(`${CONFIG.BASE_URL}/XAG/INR`, { headers: getHeaders() });

        const [goldRes, silverRes] = await Promise.all([goldReq, silverReq]);

        // Parse GoldAPI.io response
        // Response usually has: { price, currency, ... } (Price per Ounce usually, need to check unit)
        // GoldAPI.io default is Ounce? Documentation says: /XAU/INR returns price per ounce. 
        // We need to convert to 10g.

        // 1 Troy Ounce = 31.1035 grams
        const goldPriceOunce = goldRes.data.price;
        const silverPriceOunce = silverRes.data.price;

        const goldPrice10g = (goldPriceOunce / 31.1035) * 10;
        const silverPrice1kg = (silverPriceOunce / 31.1035) * 1000;

        // Simulate city variation if API doesn't give it
        // In a real production app with a "City" endpoint, we would pass ?city={city}

        return {
            gold: {
                price_24k: goldPrice10g,
                price_22k: goldPrice10g * 0.916, // Approx standard
                currency: 'INR',
                timestamp: new Date().toISOString(),
            },
            silver: {
                price_1kg: silverPrice1kg,
                price_10g: silverPrice1kg / 100,
                currency: 'INR',
                timestamp: new Date().toISOString(),
            }
        };

    } catch (error) {
        console.error("API Call Failed", error);
        // Fallback module
        return getMockCurrentPrices(city);
    }
};

export const fetchHistoryData = async () => {
    if (CONFIG.USE_MOCK || !CONFIG.API_KEY) {
        return getMockHistory();
    }
    // Implement historical fetch if supported explicitly
    return getMockHistory();
};
