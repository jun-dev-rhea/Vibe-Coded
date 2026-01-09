// Mock data to simulate API responses

export const getMockCurrentPrices = (city) => {
    // Simulate slight random variation based on city string length
    const baseGold = 62500;
    const baseSilver = 74500;
    const variation = (city.length % 5) * 100;

    return Promise.resolve({
        gold: {
            price_24k: baseGold + variation,
            price_22k: (baseGold + variation) * 0.916,
            currency: 'INR',
            timestamp: new Date().toISOString(),
        },
        silver: {
            price_1kg: baseSilver + variation,
            price_10g: (baseSilver + variation) / 100,
            currency: 'INR',
            timestamp: new Date().toISOString(),
        }
    });
};

export const getMockHistory = () => {
    const history = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        history.push({
            date: date.toISOString().split('T')[0],
            gold: 62000 + Math.random() * 1000,
            silver: 74000 + Math.random() * 1000,
        });
    }
    return Promise.resolve(history);
};
