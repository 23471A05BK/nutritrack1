import React, { useState } from 'react';
import { Search, Clock, Users, ChefHat, Heart, Star, Filter, Bookmark } from 'lucide-react';

const Recipes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const categories = [
    { id: 'all', name: 'All Recipes' },
    { id: 'breakfast', name: 'Breakfast' },
    { id: 'lunch', name: 'Lunch' },
    { id: 'dinner', name: 'Dinner' },
    { id: 'snacks', name: 'Snacks' },
    { id: 'desserts', name: 'Desserts' },
  ];

  const difficulties = [
    { id: 'all', name: 'All Levels' },
    { id: 'easy', name: 'Easy' },
    { id: 'medium', name: 'Medium' },
    { id: 'hard', name: 'Hard' },
  ];

  const recipes = [
    {
      id: 1,
      name: 'Quinoa Buddha Bowl',
      category: 'lunch',
      difficulty: 'easy',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      time: '25 min',
      servings: 2,
      calories: 420,
      protein: 18,
      rating: 4.8,
      description: 'A nutritious and colorful bowl packed with quinoa, fresh vegetables, and tahini dressing.',
      ingredients: ['1 cup quinoa', '2 cups mixed greens', '1 avocado', '1 cup chickpeas', 'Tahini dressing'],
      tags: ['Vegan', 'Gluten-Free', 'High Protein']
    },
    {
      id: 2,
      name: 'Grilled Salmon with Asparagus',
      category: 'dinner',
      difficulty: 'medium',
      image: 'https://images.pexels.com/photos/1516415/pexels-photo-1516415.jpeg?auto=compress&cs=tinysrgb&w=400',
      time: '30 min',
      servings: 4,
      calories: 380,
      protein: 35,
      rating: 4.9,
      description: 'Perfectly grilled salmon with roasted asparagus and lemon herb seasoning.',
      ingredients: ['4 salmon fillets', '1 lb asparagus', 'Lemon', 'Olive oil', 'Herbs'],
      tags: ['Keto', 'Low Carb', 'Omega-3']
    },
    {
      id: 3,
      name: 'Overnight Chia Pudding',
      category: 'breakfast',
      difficulty: 'easy',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
      time: '5 min prep',
      servings: 1,
      calories: 280,
      protein: 12,
      rating: 4.7,
      description: 'Creamy chia pudding with fresh berries and a touch of vanilla.',
      ingredients: ['3 tbsp chia seeds', '1 cup almond milk', 'Vanilla', 'Berries', 'Honey'],
      tags: ['Vegan', 'Make-Ahead', 'High Fiber']
    },
    {
      id: 4,
      name: 'Mediterranean Chicken Wrap',
      category: 'lunch',
      difficulty: 'easy',
      image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=400',
      time: '15 min',
      servings: 2,
      calories: 350,
      protein: 28,
      rating: 4.6,
      description: 'Fresh and flavorful wrap with grilled chicken, vegetables, and tzatziki.',
      ingredients: ['Chicken breast', 'Whole wheat tortilla', 'Cucumber', 'Tomatoes', 'Tzatziki'],
      tags: ['Mediterranean', 'High Protein', 'Quick']
    },
    {
      id: 5,
      name: 'Dark Chocolate Avocado Mousse',
      category: 'desserts',
      difficulty: 'easy',
      image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400',
      time: '10 min',
      servings: 4,
      calories: 180,
      protein: 4,
      rating: 4.5,
      description: 'Rich and creamy chocolate mousse made with healthy avocados.',
      ingredients: ['2 ripe avocados', 'Cocoa powder', 'Maple syrup', 'Vanilla', 'Coconut cream'],
      tags: ['Vegan', 'Healthy Dessert', 'No Bake']
    },
    {
      id: 6,
      name: 'Green Smoothie Bowl',
      category: 'breakfast',
      difficulty: 'easy',
      image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=400',
      time: '10 min',
      servings: 1,
      calories: 320,
      protein: 15,
      rating: 4.8,
      description: 'Nutrient-packed smoothie bowl with spinach, banana, and superfood toppings.',
      ingredients: ['Spinach', 'Banana', 'Protein powder', 'Almond milk', 'Toppings'],
      tags: ['Vegan', 'Superfood', 'Antioxidants']
    }
  ];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || recipe.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 professional:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
            Healthy Recipes
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300 max-w-3xl mx-auto">
            Discover delicious and nutritious recipes crafted by nutrition experts. 
            Each recipe includes detailed nutritional information and cooking instructions.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search recipes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white professional:bg-slate-800 professional:border-slate-600 professional:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex flex-wrap gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white professional:bg-slate-800 professional:border-slate-600 professional:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
              
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white professional:bg-slate-800 professional:border-slate-600 professional:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-500"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty.id} value={difficulty.id}>{difficulty.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Recipes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map(recipe => (
            <div key={recipe.id} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
              <div className="relative">
                <img 
                  src={recipe.image} 
                  alt={recipe.name}
                  className="w-full h-48 object-cover"
                />
                <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                  <Bookmark className="h-5 w-5 text-gray-600" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    recipe.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    recipe.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {recipe.difficulty}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white professional:text-slate-100">
                    {recipe.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{recipe.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300 text-sm mb-4 line-clamp-2">
                  {recipe.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{recipe.time}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{recipe.servings}</span>
                    </span>
                  </div>
                  <div className="font-semibold text-green-600 dark:text-green-400">
                    {recipe.calories} cal
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {recipe.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-green-100 dark:bg-green-900/30 professional:bg-emerald-900/30 text-green-800 dark:text-green-300 professional:text-emerald-300 px-2 py-1 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">{recipe.protein}g</span> protein
                  </div>
                  <button className="bg-green-600 dark:bg-green-500 professional:bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 dark:hover:bg-green-600 professional:hover:bg-emerald-700 transition-colors text-sm font-medium">
                    View Recipe
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <ChefHat className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">No recipes found matching your criteria.</p>
          </div>
        )}

        {/* Featured Recipe Section */}
        <div className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 professional:from-emerald-900/20 professional:to-indigo-900/20 rounded-2xl p-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
                Recipe of the Week
              </h2>
              <h3 className="text-xl font-semibold text-green-600 dark:text-green-400 professional:text-emerald-400 mb-2">
                Mediterranean Power Bowl
              </h3>
              <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300 mb-6">
                A complete meal packed with quinoa, grilled chicken, fresh vegetables, and a delicious 
                tahini dressing. Perfect for meal prep and loaded with nutrients.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400 mb-6">
                <span className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>35 min</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>4 servings</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Heart className="h-4 w-4" />
                  <span>520 cal</span>
                </span>
              </div>
              <button className="bg-green-600 dark:bg-green-500 professional:bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 dark:hover:bg-green-600 professional:hover:bg-emerald-700 transition-colors font-medium">
                Get Full Recipe
              </button>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Mediterranean Power Bowl"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipes;