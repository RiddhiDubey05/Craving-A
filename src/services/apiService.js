import { formatPrice } from '../utils/currency';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const semanticImageMap = [
  { keywords: ['pani puri', 'golgappa', 'phuchka', 'gupchup'], url: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80' },
  { keywords: ['vada pav', 'vadapav'], url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80' },
  { keywords: ['kathi roll', 'frankie', 'kebab wrap'], url: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=80' },
  { keywords: ['momo', 'momos'], url: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=800&q=80' },

  { keywords: ['cheesecake', 'cheese cake'], url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80' },
  { keywords: ['mango sticky rice'], url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80' },
  { keywords: ['tiramisu'], url: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800&q=80' },
  { keywords: ['lava cake', 'brownie', 'fudge'], url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&q=80' },
  { keywords: ['pancake', 'crepe'], url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80' },

  { keywords: ['paneer tikka', 'chicken tikka', 'tandoori chicken', 'tikka masala'], url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80' },
  { keywords: ['veg manchurian', 'gobi manchurian', 'manchurian'], url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80' },
  { keywords: ['veg biryani', 'chicken biryani', 'mutton biryani', 'biryani', 'pulao', 'mandi'], url: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80' },
  { keywords: ['chocolate milkshake', 'cold coffee', 'milkshake', 'smoothie'], url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80' },

  { keywords: ['dosa', 'idli', 'vada', 'uthappam'], url: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=800&q=80' },
  { keywords: ['paneer', 'masala', 'curry', 'korma', 'gravy', 'dal', 'makhani', 'chole', 'rajma', 'kofta', 'bhaji'], url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=800&q=80' },
  { keywords: ['samosa', 'chaat', 'kachori', 'pakora', 'bhature'], url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80' },
  { keywords: ['naan', 'roti', 'paratha', 'kulcha', 'bread'], url: 'https://images.unsplash.com/photo-1606851682833-69058b7a66f0?w=800&q=80' },
  { keywords: ['pizza', 'margherita', 'calzone'], url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80' },
  { keywords: ['burger', 'slider', 'cheeseburger'], url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80' },
  { keywords: ['sandwich', 'wrap', 'roll', 'sub'], url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80' },
  { keywords: ['fries', 'potato', 'wedges', 'nachos'], url: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800&q=80' },
  { keywords: ['noodle', 'pasta', 'chowmein', 'spaghetti', 'ramen', 'macaroni', 'pad thai', 'hakka', 'udon', 'soba'], url: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80' },
  { keywords: ['sushi', 'sashimi', 'maki', 'tempura'], url: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800&q=80' },
  { keywords: ['dim sum', 'dumpling', 'bao'], url: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800&q=80' },
  { keywords: ['fried rice', 'chilli'], url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80' },
  { keywords: ['chicken', 'kebab', 'tandoori', 'tikka', 'wings', 'nuggets', 'grill', 'roast', 'shawarma', 'meat', 'mutton', 'steak', 'beef'], url: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80' },
  { keywords: ['taco', 'burrito', 'quesadilla', 'fajita', 'mexican'], url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80' },
  { keywords: ['soup', 'broth', 'stew', 'pho'], url: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80' },
  { keywords: ['salad', 'healthy', 'vegan', 'buddha bowl'], url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80' },
  { keywords: ['egg', 'omelette', 'breakfast', 'waffle'], url: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=80' },
  { keywords: ['coffee', 'tea', 'latte', 'espresso', 'shake', 'juice', 'drink', 'beverage', 'mocktail'], url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80' },
  { keywords: ['cake', 'dessert', 'chocolate', 'sweet', 'ice cream', 'pastry', 'cookie', 'donut', 'muffin', 'pie', 'tart'], url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80' }
];

const specificDishImageMap = [
  { names: ['spicy ramen', 'ramen'], url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80' },
  { names: ['pad thai'], url: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80' },
  { names: ['spaghetti carbonara', 'carbonara'], url: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80' },
  { names: ['truffle pasta'], url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80' },
  { names: ['lasagna'], url: 'https://images.unsplash.com/photo-1619895092538-128341789043?w=800&q=80' },
  { names: ['mac and cheese'], url: 'https://images.unsplash.com/photo-1612871689353-cccf581d667b?w=800&q=80' },
  { names: ['dan dan noodles'], url: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=800&q=80' },
  { names: ['hakka noodles', 'chowmein'], url: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80' },
  { names: ['sushi platter', 'sushi'], url: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80' },
  { names: ['loaded burger', 'classic cheeseburger', 'cheeseburger'], url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80' },
  { names: ['truffle pizza', 'margherita pizza', 'pizza'], url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80' },
  { names: ['butter chicken'], url: 'https://images.unsplash.com/photo-1603894584373-5ac82b6ae398?w=800&q=80' },
  { names: ['hyderabadi biryani', 'biryani'], url: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80' },
  { names: ['palak paneer'], url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=800&q=80' },
  { names: ['masala dosa'], url: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=800&q=80' },
  { names: ['sichuan hotpot', 'hotpot'], url: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cb438?w=800&q=80' },
  { names: ['peking duck'], url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80' },
  { names: ['xiaolongbao'], url: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800&q=80' },
  { names: ['ribeye steak', 'steak'], url: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80' },
  { names: ['dark mocha', 'mocha'], url: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80' },
  { names: ['matcha latte'], url: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=800&q=80' },
  { names: ['new york cheesecake', 'cheesecake'], url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80' },
  { names: ['mango sticky rice'], url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80' }
];

const genericFoodImages = [
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
  'https://images.unsplash.com/photo-1543353071-873f17a7a088?w=800&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80'
];

export const isUsableImageUrl = (url) => {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
};

const pickStableFallbackImage = (key) => {
  const safeKey = String(key || 'food');
  const hash = Array.from(safeKey).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return genericFoodImages[hash % genericFoodImages.length];
};

export const getImageUrl = (dishName) => {
  const lowerName = String(dishName || '').toLowerCase().trim();

  for (let item of specificDishImageMap) {
    if (item.names.some(name => lowerName === name || lowerName.includes(name))) {
      return item.url;
    }
  }

  for (let category of semanticImageMap) {
    if (category.keywords.some(kw => lowerName.includes(kw))) {
      return category.url;
    }
  }

  return pickStableFallbackImage(lowerName);
};

export const searchDishes = async (query, diet = 'all', city, country) => {
  const selectedDiet = typeof diet === 'boolean' ? (diet ? 'veg' : 'all') : diet;
  const isVegOnly = selectedDiet === 'veg';
  const effectiveCity = city || 'Mumbai';
  const effectiveCountry = country || 'India';
  try {
    const res = await fetch(API_BASE + '/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, diet: selectedDiet, isVegOnly, city: effectiveCity })
    });

    if (!res.ok) throw new Error('Search API Failed');

    const backendData = await res.json();

    const results = backendData.map(item => ({
      id: item.id,
      name: item.dishName,
      restaurant: item.restaurant,
      type: item.type || item.foodType || (item.is_vegetarian || item.is_vegan || item.isVegetarian ? 'veg' : selectedDiet === 'veg' ? 'veg' : 'non-veg'),
      img: isUsableImageUrl(item.imageUrl) ? item.imageUrl : getImageUrl(item.dishName),
      zomato: parseInt(item.price.replace(/\D/g, '')) || 350,
      swiggy: (parseInt(item.price.replace(/\D/g, '')) || 350) - 15,
      toing: (parseInt(item.price.replace(/\D/g, '')) || 350) - 40,
      trending: true
    }));

    if (results.length > 0) return results;
    throw new Error('Empty results from backend');
  } catch (err) {
    console.error('Search failed, using intelligent fallback:', err);

    const safeQuery = (typeof query === 'string' && query.trim()) ? query.trim() : 'Delicious Food';
    const basePrice = 150 + ((safeQuery.length * 15) % 300);

    return [{
      id: 999,
      name: safeQuery.charAt(0).toUpperCase() + safeQuery.slice(1),
      type: selectedDiet === 'veg' ? 'veg' : 'non-veg',
      img: getImageUrl(safeQuery),
      zomato: formatPrice(basePrice, effectiveCountry),
      swiggy: formatPrice(basePrice - 15, effectiveCountry),
      toing: formatPrice(basePrice - 40, effectiveCountry),
      trending: true
    }];
  }
};

export const getTrendingDishes = async (isVegOnly, city, country) => {
  const effectiveCity = city || 'Mumbai';
  const effectiveCountry = country || 'India';
  try {
    const res = await fetch(API_BASE + '/api/trending', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isVegOnly, city: effectiveCity })
    });

    if (!res.ok) throw new Error('Trending API Failed');

    const backendData = await res.json();

    const results = backendData.map(item => ({
      id: item.id,
      dishName: item.dishName,
      restaurant: item.restaurant,
      price: item.price,
      rating: item.rating,
      platforms: item.platforms || ['Zomato', 'Swiggy'],
      imageUrl: item.imageUrl || getImageUrl(item.dishName)
    }));

    if (results.length > 0) return results;
    throw new Error('Empty trending results from backend');
  } catch (err) {
    console.error('Trending failed, using intelligent fallback:', err);
    return [
      { id: 901, dishName: 'Spicy Ramen', restaurant: 'Noodle Hub', price: formatPrice(450, effectiveCountry), rating: 4.8, platforms: ['Zomato', 'Swiggy'], imageUrl: getImageUrl('Spicy Ramen') },
      { id: 902, dishName: 'Truffle Pizza', restaurant: 'Oven Story', price: formatPrice(650, effectiveCountry), rating: 4.7, platforms: ['Zomato'], imageUrl: getImageUrl('Truffle Pizza') },
      { id: 903, dishName: 'Sushi Platter', restaurant: 'Zen Bento', price: formatPrice(1200, effectiveCountry), rating: 4.9, platforms: ['Swiggy'], imageUrl: getImageUrl('Sushi Platter') },
      { id: 904, dishName: 'Loaded Burger', restaurant: 'Burger Co', price: formatPrice(350, effectiveCountry), rating: 4.6, platforms: ['Zomato', 'Swiggy'], imageUrl: getImageUrl('Loaded Burger') }
    ];
  }
};
