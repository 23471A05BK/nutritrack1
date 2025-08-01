import React, { useState } from 'react';
import { Search, Zap, Shield, Heart, Brain, Bone } from 'lucide-react';

const Nutrients = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Nutrients' },
    { id: 'vitamins', name: 'Vitamins' },
    { id: 'minerals', name: 'Minerals' },
    { id: 'macronutrients', name: 'Macronutrients' },
  ];

  const nutrients = [
    {
      id: 1,
      name: 'Vitamin C',
      category: 'vitamins',
      icon: <Shield className="h-6 w-6 text-orange-500" />,
      description: 'Essential for immune system function and collagen production',
      benefits: ['Immune support', 'Antioxidant protection', 'Wound healing'],
      sources: ['Citrus fruits', 'Bell peppers', 'Strawberries', 'Broccoli'],
      dailyValue: '90mg (men), 75mg (women)',
      color: 'orange'
    },
    {
      id: 2,
      name: 'Vitamin D',
      category: 'vitamins',
      icon: <Bone className="h-6 w-6 text-yellow-500" />,
      description: 'Crucial for bone health and calcium absorption',
      benefits: ['Bone strength', 'Immune function', 'Mood regulation'],
      sources: ['Sunlight', 'Fatty fish', 'Fortified milk', 'Egg yolks'],
      dailyValue: '600-800 IU',
      color: 'yellow'
    },
    {
      id: 3,
      name: 'Iron',
      category: 'minerals',
      icon: <Zap className="h-6 w-6 text-red-500" />,
      description: 'Essential for oxygen transport and energy production',
      benefits: ['Prevents anemia', 'Energy production', 'Cognitive function'],
      sources: ['Red meat', 'Spinach', 'Beans', 'Fortified cereals'],
      dailyValue: '8mg (men), 18mg (women)',
      color: 'red'
    },
    {
      id: 4,
      name: 'Omega-3 Fatty Acids',
      category: 'macronutrients',
      icon: <Heart className="h-6 w-6 text-blue-500" />,
      description: 'Essential fats for heart and brain health',
      benefits: ['Heart health', 'Brain function', 'Anti-inflammatory'],
      sources: ['Fatty fish', 'Walnuts', 'Flaxseeds', 'Chia seeds'],
      dailyValue: '1.1-1.6g',
      color: 'blue'
    },
    {
      id: 5,
      name: 'Vitamin B12',
      category: 'vitamins',
      icon: <Brain className="h-6 w-6 text-purple-500" />,
      description: 'Essential for nerve function and red blood cell formation',
      benefits: ['Nervous system health', 'Energy metabolism', 'DNA synthesis'],
      sources: ['Meat', 'Fish', 'Dairy products', 'Fortified cereals'],
      dailyValue: '2.4mcg',
      color: 'purple'
    },
    {
      id: 6,
      name: 'Calcium',
      category: 'minerals',
      icon: <Bone className="h-6 w-6 text-green-500" />,
      description: 'Essential for strong bones and teeth',
      benefits: ['Bone health', 'Muscle function', 'Blood clotting'],
      sources: ['Dairy products', 'Leafy greens', 'Sardines', 'Almonds'],
      dailyValue: '1000-1200mg',
      color: 'green'
    }
  ];

  const filteredNutrients = nutrients.filter(nutrient => {
    const matchesSearch = nutrient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         nutrient.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || nutrient.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Essential Nutrients Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore comprehensive information about vitamins, minerals, and macronutrients 
            essential for optimal health and wellbeing.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search nutrients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-green-50 border border-gray-300'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Nutrients Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNutrients.map(nutrient => (
            <div key={nutrient.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
              <div className={`h-2 bg-${nutrient.color}-500`}></div>
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  {nutrient.icon}
                  <h3 className="text-xl font-bold text-gray-900">{nutrient.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-4">{nutrient.description}</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Key Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {nutrient.benefits.map((benefit, index) => (
                        <span
                          key={index}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Food Sources:</h4>
                    <p className="text-gray-600 text-sm">{nutrient.sources.join(', ')}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Daily Value:</h4>
                    <p className="text-green-600 font-medium">{nutrient.dailyValue}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredNutrients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No nutrients found matching your search.</p>
          </div>
        )}

        {/* Educational Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Understanding Nutrients
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Vitamins</h3>
              <p className="text-gray-600 text-sm">
                Organic compounds essential for normal growth and nutrition, required in small quantities.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Zap className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Minerals</h3>
              <p className="text-gray-600 text-sm">
                Inorganic substances that help regulate body processes and build body tissues.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Macronutrients</h3>
              <p className="text-gray-600 text-sm">
                Nutrients needed in large amounts that provide energy: carbohydrates, proteins, and fats.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrients;