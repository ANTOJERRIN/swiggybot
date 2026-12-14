import React, { useState } from 'react';
import { Bot, User, ChefHat, Star, Clock } from 'lucide-react';

interface UserData {
  username: string;
  favoriteFood: string;
}

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
}

const restaurants: Record<string, Restaurant[]> = {
  pizza: [
    { id: 1, name: "Cornerhouse Pizza Co.", cuisine: "Italian", rating: 4.5, deliveryTime: "25-30 min", image: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg" },
    { id: 2, name: "Polar Bear Pizzeria", cuisine: "Wood-fired Pizza", rating: 4.7, deliveryTime: "20-25 min", image: "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg" },
    { id: 3, name: "Slice Paradise", cuisine: "New York Style", rating: 4.3, deliveryTime: "30-35 min", image: "https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg" }
  ],
  burger: [
    { id: 4, name: "Cornerhouse Grill", cuisine: "American", rating: 4.6, deliveryTime: "20-25 min", image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg" },
    { id: 5, name: "Polar Bear Burgers", cuisine: "Gourmet Burgers", rating: 4.8, deliveryTime: "25-30 min", image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg" },
    { id: 6, name: "Mighty Burger Co.", cuisine: "Classic American", rating: 4.4, deliveryTime: "15-20 min", image: "https://images.pexels.com/photos/1556698/pexels-photo-1556698.jpeg" }
  ],
  chinese: [
    { id: 7, name: "Cornerhouse Dragon", cuisine: "Authentic Chinese", rating: 4.5, deliveryTime: "30-35 min", image: "https://images.pexels.com/photos/1907244/pexels-photo-1907244.jpeg" },
    { id: 8, name: "Polar Bear Wok", cuisine: "Asian Fusion", rating: 4.6, deliveryTime: "25-30 min", image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg" },
    { id: 9, name: "Golden Chopsticks", cuisine: "Traditional Chinese", rating: 4.3, deliveryTime: "35-40 min", image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg" }
  ],
  indian: [
    { id: 10, name: "Cornerhouse Spice", cuisine: "North Indian", rating: 4.7, deliveryTime: "30-35 min", image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg" },
    { id: 11, name: "Polar Bear Curry", cuisine: "South Indian", rating: 4.5, deliveryTime: "25-30 min", image: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg" },
    { id: 12, name: "Spice Route", cuisine: "Regional Indian", rating: 4.4, deliveryTime: "35-40 min", image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg" }
  ]
};

function App() {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState<UserData>({
    username: '',
    favoriteFood: ''
  });

  const [shortlist, setShortlist] = useState<number[]>([]);

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userData.username.trim()) {
      setUserData(prev => ({ ...prev, username: prev.username.trim() }));
      setStep(2);
    }
  };

  const handleFoodSelect = (food: string) => {
    setUserData(prev => ({ ...prev, favoriteFood: food }));
    setStep(3);
  };

  const resetApp = () => {
    setStep(1);
    setUserData({ username: '', favoriteFood: '' });
    setShortlist([]);
  };

  const toggleShortlist = (id: number) => {
    setShortlist(current => current.includes(id)
      ? current.filter(saved => saved !== id)
      : [...current, id]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-black to-red-800">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-red-500/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-red-600 p-2 rounded-lg">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">SwiggyBot</h1>
                <p className="text-red-300 text-sm">by Jerrin & Co</p>
              </div>
            </div>
            {step > 1 && (
              <button
                onClick={resetApp}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Start Over
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Step 1: Display name */}
        {step === 1 && (
          <div className="max-w-md mx-auto">
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-red-500/30">
              <div className="text-center mb-8">
                <div className="bg-red-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-10 h-10 text-white animate-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Welcome to SwiggyBot!</h2>
                <p className="text-red-300">Enter a display name to browse sample food recommendations.</p>
              </div>

              <form onSubmit={handleUserSubmit} className="space-y-6">
                <div>
                  <label htmlFor="display-name" className="block text-white font-semibold mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Username
                  </label>
                  <input
                    id="display-name"
                    type="text"
                    maxLength={80}
                    value={userData.username}
                    onChange={(e) => setUserData(prev => ({ ...prev, username: e.target.value }))}
                    className="w-full bg-black/50 border border-red-500/50 rounded-lg px-4 py-3 text-white placeholder-red-300/50 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
                    placeholder="Enter your username"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={!userData.username.trim()}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 rounded-lg transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  Continue
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Step 2: Food Preference */}
        {step === 2 && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="bg-red-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bot className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Hey {userData.username}! 👋
              </h2>
              <p className="text-xl text-red-300">What's your favorite type of food?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { key: 'pizza', name: 'Pizza', emoji: '🍕', color: 'from-orange-500 to-red-600' },
                { key: 'burger', name: 'Burger', emoji: '🍔', color: 'from-yellow-500 to-orange-600' },
                { key: 'chinese', name: 'Chinese', emoji: '🥢', color: 'from-green-500 to-teal-600' },
                { key: 'indian', name: 'Indian', emoji: '🍛', color: 'from-purple-500 to-pink-600' }
              ].map((food) => (
                <button
                  key={food.key}
                  onClick={() => handleFoodSelect(food.key)}
                  className={`bg-gradient-to-br ${food.color} p-8 rounded-2xl hover:scale-105 transform transition-all duration-300 shadow-xl hover:shadow-2xl group`}
                >
                  <div className="text-6xl mb-4 group-hover:animate-bounce">{food.emoji}</div>
                  <h3 className="text-2xl font-bold text-white">{food.name}</h3>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Restaurant Recommendations */}
        {step === 3 && (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="bg-red-600 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <Bot className="w-12 h-12 text-white" />
                <div className="absolute -top-2 -right-2 text-4xl">🍽️</div>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Sample {userData.favoriteFood} recommendations
              </h2>
              <p className="text-xl text-red-300">Browse the demo catalogue and save a shortlist.</p>
              <p role="status" className="mt-3 text-white">{shortlist.length} shortlisted</p>
              {shortlist.length > 0 && (
                <ul aria-label="Shortlisted restaurants" className="mt-2 text-red-200">
                  {Object.values(restaurants).flat().filter(restaurant => shortlist.includes(restaurant.id)).map(restaurant => (
                    <li key={restaurant.id}>{restaurant.name}</li>
                  ))}
                </ul>
              )}
              <button onClick={() => setStep(2)} className="mt-4 rounded-lg border border-red-400 px-4 py-2 text-white">
                Change cuisine
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {restaurants[userData.favoriteFood]?.map((restaurant) => (
                <div
                  key={restaurant.id}
                  className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-red-500/30 hover:border-red-400 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  <div className="relative">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-white font-semibold">{restaurant.rating}</span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{restaurant.name}</h3>
                    <p className="text-red-300 mb-4">{restaurant.cuisine}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-gray-300">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{restaurant.deliveryTime}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => toggleShortlist(restaurant.id)}
                      aria-pressed={shortlist.includes(restaurant.id)}
                      aria-label={`Shortlist ${restaurant.name}`}
                      className="w-full mt-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg transition-all duration-200 transform hover:scale-105">
                      {shortlist.includes(restaurant.id) ? 'Shortlisted' : 'Add to shortlist'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-red-500/30 inline-block">
                <Bot className="w-16 h-16 text-red-400 mx-auto mb-4" />
                <p className="text-white text-lg">
                  Enjoying your personalized recommendations? 
                  <br />
                  <span className="text-red-400 font-semibold">SwiggyBot is here to serve! 🤖🍽️</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-sm border-t border-red-500/30 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Bot className="w-6 h-6 text-red-400" />
            <span className="text-white font-semibold">Powered by SwiggyBot AI</span>
          </div>
          <p className="text-red-300">© 2025 SwiggyBot - Created by Jerrin & Co Members</p>
        </div>
      </footer>
    </div>
  );
}

export default App;