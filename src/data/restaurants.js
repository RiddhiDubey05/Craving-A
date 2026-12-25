const RESTAURANTS_BY_CITY = {
  Mumbai: [
    { id: 'mumbai-1', name: 'The Bombay Canteen', cuisine: 'Modern Indian', rating: 4.7, price: '₹₹₹', specialty: 'Seasonal Indian plates', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=85' },
    { id: 'mumbai-2', name: 'Masala Library', cuisine: 'Progressive Indian', rating: 4.6, price: '₹₹₹₹', specialty: 'Tasting menus', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85' },
    { id: 'mumbai-3', name: 'Britannia & Co.', cuisine: 'Parsi · Cafe', rating: 4.5, price: '₹₹', specialty: 'Berry pulao', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=85' },
    { id: 'mumbai-4', name: 'Bombay Canteen Bakery', cuisine: 'Bakery · Cafe', rating: 4.4, price: '₹₹', specialty: 'Fresh bakes and coffee', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900&q=85' }
  ],
  Pune: [
    { id: 'pune-1', name: 'Vaishali', cuisine: 'South Indian', rating: 4.6, price: '₹₹', specialty: 'Crisp dosas', image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=900&q=85' },
    { id: 'pune-2', name: 'Kayani Bakery', cuisine: 'Bakery', rating: 4.7, price: '₹', specialty: 'Shrewsbury biscuits', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=85' },
    { id: 'pune-3', name: 'Malaka Spice', cuisine: 'Asian', rating: 4.5, price: '₹₹₹', specialty: 'Pan-Asian comfort food', image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&q=85' }
  ],
  Bengaluru: [
    { id: 'bengaluru-1', name: 'MTR', cuisine: 'South Indian', rating: 4.7, price: '₹₹', specialty: 'Rava idli and filter coffee', image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=900&q=85' },
    { id: 'bengaluru-2', name: 'Karavalli', cuisine: 'Coastal Indian', rating: 4.6, price: '₹₹₹₹', specialty: 'Coastal classics', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85' },
    { id: 'bengaluru-3', name: 'Third Wave Coffee', cuisine: 'Cafe · Coffee', rating: 4.4, price: '₹₹', specialty: 'Specialty coffee', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85' }
  ],
  Hyderabad: [
    { id: 'hyderabad-1', name: 'Paradise', cuisine: 'Hyderabadi', rating: 4.5, price: '₹₹', specialty: 'Hyderabadi biryani', latitude: 17.44201, longitude: 78.48727, image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=900&q=85' },
    { id: 'hyderabad-2', name: 'Shah Ghouse', cuisine: 'Mughlai · Indian', rating: 4.6, price: '₹₹', specialty: 'Haleem and kebabs', latitude: 17.348008, longitude: 78.470126, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85' },
    { id: 'hyderabad-3', name: 'Chutneys', cuisine: 'South Indian', rating: 4.4, price: '₹₹', specialty: 'Regional breakfasts', latitude: 17.42619, longitude: 78.44762, image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=900&q=85' },
    { id: 'hyderabad-4', name: 'Nayaab', cuisine: 'Hyderabadi · Mughlai', rating: 4.3, price: '₹₹', specialty: 'Old City classics', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85' },
    { id: 'hyderabad-5', name: 'Jewel of Nizam', cuisine: 'Fine Dining · Indian', rating: 4.7, price: '₹₹₹₹', specialty: 'Rooftop royal dining', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85' },
    { id: 'hyderabad-6', name: 'Conçu', cuisine: 'Cafe · Bakery', rating: 4.2, price: '₹₹', specialty: 'Desserts and coffee', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900&q=85' },
    { id: 'hyderabad-7', name: 'Exotica', cuisine: 'North Indian · Rooftop', rating: 4.1, price: '₹₹₹', specialty: 'City-view dinners', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=85' },
    { id: 'hyderabad-8', name: 'Kebabs & Kurries', cuisine: 'Indian · Kebabs', rating: 3.9, price: '₹₹₹', specialty: 'Tandoor favourites', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b6ae398?w=900&q=85' },
    { id: 'hyderabad-9', name: 'Roastery Coffee House', cuisine: 'Cafe · Coffee', rating: 4.5, price: '₹₹', specialty: 'Slow coffee and brunch', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85' },
    { id: 'hyderabad-10', name: 'Bawarchi', cuisine: 'Hyderabadi · Biryani', rating: 4.0, price: '₹₹', specialty: 'Biryani institution', image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=900&q=85' }
  ],
  'New Delhi': [
    { id: 'delhi-1', name: 'Indian Accent', cuisine: 'Modern Indian', rating: 4.8, price: '₹₹₹₹', specialty: 'Contemporary tasting menus', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85' },
    { id: 'delhi-2', name: 'Khan Chacha', cuisine: 'Mughlai · Street Food', rating: 4.5, price: '₹₹', specialty: 'Seekh kebab rolls', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&q=85' },
    { id: 'delhi-3', name: 'Sita Ram Diwan Chand', cuisine: 'North Indian', rating: 4.6, price: '₹', specialty: 'Chole bhature', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85' }
  ],
  Chennai: [
    { id: 'chennai-1', name: 'Murugan Idli Shop', cuisine: 'South Indian', rating: 4.6, price: '₹₹', specialty: 'Soft idlis and chutneys', image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=900&q=85' },
    { id: 'chennai-2', name: 'Dakshin', cuisine: 'South Indian', rating: 4.5, price: '₹₹₹₹', specialty: 'Tamil regional cuisine', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85' },
    { id: 'chennai-3', name: 'Amethyst', cuisine: 'Cafe · Bakery', rating: 4.4, price: '₹₹₹', specialty: 'Garden cafe dining', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900&q=85' }
  ],
  Kolkata: [
    { id: 'kolkata-1', name: '6 Ballygunge Place', cuisine: 'Bengali', rating: 4.6, price: '₹₹', specialty: 'Home-style Bengali food', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b6ae398?w=900&q=85' },
    { id: 'kolkata-2', name: 'Peter Cat', cuisine: 'Continental · Cafe', rating: 4.5, price: '₹₹', specialty: 'Chelo kebab', image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&q=85' },
    { id: 'kolkata-3', name: 'K.C. Das', cuisine: 'Bengali · Sweets', rating: 4.4, price: '₹', specialty: 'Rasgulla and mishti', image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=900&q=85' }
  ],
  Jaipur: [
    { id: 'jaipur-1', name: '1135 AD', cuisine: 'Rajasthani', rating: 4.7, price: '₹₹₹₹', specialty: 'Royal Rajasthani dining', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85' },
    { id: 'jaipur-2', name: 'Laxmi Misthan Bhandar', cuisine: 'Rajasthani · Sweets', rating: 4.5, price: '₹₹', specialty: 'Dal baati churma', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b6ae398?w=900&q=85' },
    { id: 'jaipur-3', name: 'Tapri Central', cuisine: 'Cafe · Indian', rating: 4.4, price: '₹₹', specialty: 'Chai and small plates', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85' }
  ]
};

export const getRestaurantsForCity = (city) => {
  return RESTAURANTS_BY_CITY[city] || RESTAURANTS_BY_CITY.Mumbai;
};

export const getRestaurantCities = () => Object.keys(RESTAURANTS_BY_CITY);
