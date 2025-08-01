import React, { useState } from 'react';
import { Calendar, Plus, Clock, Users, ChefHat } from 'lucide-react';

const MealPlanner = () => {
  const [selectedDay, setSelectedDay] = useState('monday');
  const [meals, setMeals] = useState<any>({
    monday: { breakfast: null, lunch: null, dinner: null, snacks: [] },
    tuesday: { breakfast: null, lunch: null, dinner: null, snacks: [] },
    wednesday: { breakfast: null, lunch: null, dinner: null, snacks: [] },
    thursday: { breakfast: null, lunch: null, dinner: null, snacks: [] },
    friday: { breakfast: null, lunch: null, dinner: null, snacks: [] },
    saturday: { breakfast: null, lunch: null, dinner: null, snacks: [] },
    sunday: { breakfast: null, lunch: null, dinner: null, snacks: [] },
  });

  const days = [
    'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
  ];

  const mealTypes = [
    { id: 'breakfast', name: 'Breakfast', icon: '🌅' },
    { id: 'lunch', name: 'Lunch', icon: '☀️' },
    { id: 'dinner', name: 'Dinner', icon: '🌙' },
  ];

  const sampleMeals = [
    {
      id: 1,
      name: 'Greek Yogurt Parfait',
      type: 'breakfast',
      calories: 250,
      protein: 15,
      carbs: 30,
      fat: 8,
      time: '10 min',
      difficulty: 'Easy'
    },
    {
      id: 2,
      name: 'Grilled Chicken Salad',
      type: 'lunch',
      calories: 350,
      protein: 35,
      carbs: 15,
      fat: 18,
      time: '15 min',
      difficulty: 'Easy'
    },
    {
      id: 3,
      name: 'Salmon with Quinoa',
      type: 'dinner',
      calories: 450,
      protein: 30,
      carbs: 40,
      fat: 20,
      time: '25 min',
      difficulty: 'Medium'
    },
    {
      id: 4,
      name: 'Overnight Oats',
      type: 'breakfast',
      calories: 300,
      protein: 12,
      carbs: 45,
      fat: 10,
      time: '5 min prep',
      difficulty: 'Easy'
    },
    {
      id: 5,
      name: 'Turkey Wrap',
      type: 'lunch',
      calories: 380,
      protein: 25,
      carbs: 35,
      fat: 15,
      time: '8 min',
      difficulty: 'Easy'
    },
    {
      id: 6,
      name: 'Vegetable Stir Fry',
      type: 'dinner',
      calories: 320,
      protein: 15,
      carbs: 50,
      fat: 12,
      time: '20 min',
      difficulty: 'Medium'
    }
  ];

  const addMealToDay = (meal: any, mealType: string) => {
    setMeals({
      ...meals,
      [selectedDay]: {
        ...meals[selectedDay],
        [mealType]: meal
      }
    });
  };

  const getDayNutrition = (day: string) => {
    const dayMeals = meals[day];
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    Object.values(dayMeals).forEach((meal: any) => {
      if (meal && meal.calories) {
        totalCalories += meal.calories;
        totalProtein += meal.protein;
        totalCarbs += meal.carbs;
        totalFat += meal.fat;
      }
    });

    return { totalCalories, totalProtein, totalCarbs, totalFat };
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Calendar className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Meal Planner
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Plan your weekly meals and track your nutrition intake. Build healthy eating habits 
            with our smart meal planning system.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Day Selection Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Select Day</h3>
              <div className="space-y-2">
                {days.map(day => {
                  const nutrition = getDayNutrition(day);
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedDay === day
                          ? 'bg-green-600 text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="font-medium capitalize">{day}</div>
                      <div className={`text-sm ${selectedDay === day ? 'text-green-100' : 'text-gray-500'}`}>
                        {nutrition.totalCalories} cal
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Day Summary */}
            <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Day Summary</h3>
              {(() => {
                const nutrition = getDayNutrition(selectedDay);
                return (
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Calories</span>
                      <span className="font-semibold">{nutrition.totalCalories}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Protein</span>
                      <span className="font-semibold">{nutrition.totalProtein}g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Carbs</span>
                      <span className="font-semibold">{nutrition.totalCarbs}g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fat</span>
                      <span className="font-semibold">{nutrition.totalFat}g</span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Current Day Header */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 capitalize">
                {selectedDay} Meal Plan
              </h2>
            </div>

            {/* Meal Slots */}
            <div className="space-y-6">
              {mealTypes.map(mealType => (
                <div key={mealType.id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                      <span>{mealType.icon}</span>
                      <span>{mealType.name}</span>
                    </h3>
                  </div>

                  {meals[selectedDay][mealType.id] ? (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {meals[selectedDay][mealType.id].name}
                          </h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{meals[selectedDay][mealType.id].time}</span>
                            </span>
                            <span>{meals[selectedDay][mealType.id].difficulty}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-green-600">
                            {meals[selectedDay][mealType.id].calories} cal
                          </div>
                          <div className="text-sm text-gray-600">
                            P:{meals[selectedDay][mealType.id].protein}g | 
                            C:{meals[selectedDay][mealType.id].carbs}g | 
                            F:{meals[selectedDay][mealType.id].fat}g
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {sampleMeals
                        .filter(meal => meal.type === mealType.id)
                        .map(meal => (
                          <div key={meal.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <h4 className="font-semibold text-gray-900 mb-2">{meal.name}</h4>
                            <div className="text-sm text-gray-600 space-y-1 mb-3">
                              <div className="flex justify-between">
                                <span>Calories:</span>
                                <span className="font-medium">{meal.calories}</span>
                              </div>
                              <div className="flex items-center space-x-4">
                                <span className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{meal.time}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <ChefHat className="h-3 w-3" />
                                  <span>{meal.difficulty}</span>
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => addMealToDay(meal, mealType.id)}
                              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center justify-center space-x-1"
                            >
                              <Plus className="h-4 w-4" />
                              <span>Add to Plan</span>
                            </button>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Weekly Overview */}
            <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Weekly Overview</h3>
              <div className="grid grid-cols-7 gap-2">
                {days.map(day => {
                  const nutrition = getDayNutrition(day);
                  return (
                    <div key={day} className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm font-medium capitalize text-gray-900 mb-1">
                        {day.substring(0, 3)}
                      </div>
                      <div className="text-xs text-gray-600">
                        {nutrition.totalCalories} cal
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlanner;