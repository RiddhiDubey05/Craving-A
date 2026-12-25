const DISHES = [
  { id: 'hyd-dish-1', name: 'Chicken Biryani', restaurant: 'Paradise', cuisine: 'Hyderabadi', price: 280, rating: 4.5, diet: 'non-veg', neighborhood: 'Secunderabad', tags: ['spicy', 'comfort', 'biryani'], image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=900&q=85' },
  { id: 'hyd-dish-2', name: 'Mutton Haleem', restaurant: 'Shah Ghouse', cuisine: 'Hyderabadi', price: 220, rating: 4.6, diet: 'non-veg', neighborhood: 'Old City', tags: ['spicy', 'comfort', 'haleem'], image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85' },
  { id: 'hyd-dish-3', name: 'Masala Dosa', restaurant: 'Chutneys', cuisine: 'South Indian', price: 160, rating: 4.4, diet: 'veg', neighborhood: 'Banjara Hills', tags: ['comfort', 'dosa', 'affordable'], image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=900&q=85' },
  { id: 'hyd-dish-4', name: 'Paneer Tikka', restaurant: 'Jewel of Nizam', cuisine: 'Indian', price: 320, rating: 4.7, diet: 'veg', neighborhood: 'Golkonda', tags: ['spicy', 'premium', 'kebab'], image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&q=85' },
  { id: 'hyd-dish-5', name: 'Irani Chai & Osmania Biscuit', restaurant: 'Nimrah Cafe', cuisine: 'Hyderabadi Cafe', price: 90, rating: 4.3, diet: 'veg', neighborhood: 'Charminar', tags: ['sweet', 'street', 'chai', 'affordable'], image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=900&q=85' },
  { id: 'hyd-dish-6', name: 'Chicken Mandi', restaurant: 'Mandi 36', cuisine: 'Arabian', price: 350, rating: 4.2, diet: 'non-veg', neighborhood: 'Tolichowki', tags: ['spicy', 'comfort', 'mandi'], image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85' },
  { id: 'hyd-dish-7', name: 'Veg Momos', restaurant: 'Momo House', cuisine: 'Tibetan', price: 140, rating: 4.1, diet: 'veg', neighborhood: 'Madhapur', tags: ['street', 'affordable', 'momos'], image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=900&q=85' },
  { id: 'hyd-dish-8', name: 'Double Ka Meetha', restaurant: 'Nayaab', cuisine: 'Hyderabadi Dessert', price: 130, rating: 4.3, diet: 'veg', neighborhood: 'Charminar', tags: ['sweet', 'dessert'], image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=900&q=85' },
  { id: 'hyd-dish-9', name: 'Andhra Meals', restaurant: 'Ulavacharu', cuisine: 'Andhra', price: 240, rating: 4.4, diet: 'veg', neighborhood: 'Jubilee Hills', tags: ['spicy', 'comfort', 'healthy'], image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85' },
  { id: 'hyd-dish-10', name: 'Chocolate Tres Leches', restaurant: 'Concu', cuisine: 'Bakery', price: 260, rating: 4.5, diet: 'veg', neighborhood: 'Jubilee Hills', tags: ['sweet', 'dessert'], image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85' },
];

export const getDishesForCity = (city) => city === 'Hyderabad' ? DISHES : DISHES;

export const getDishReason = (dish, query, budget) => {
  const reasons = [];
  const normalized = query.toLowerCase();
  if (budget && dish.price <= budget) reasons.push(`fits under ₹${budget}`);
  if (dish.tags.some((tag) => normalized.includes(tag))) reasons.push('matches your craving');
  if (!reasons.length) reasons.push(`${dish.cuisine} favourite in ${dish.neighborhood}`);
  return reasons.join(' and ');
};
