import React, { useState } from 'react';
import { Calculator as CalcIcon, Target, TrendingUp, Info } from 'lucide-react';

const Calculator = () => {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    activity: 'moderate',
    goal: 'maintain'
  });
  const [results, setResults] = useState<any>(null);

  const activityLevels = {
    sedentary: { multiplier: 1.2, label: 'Sedentary (little/no exercise)' },
    light: { multiplier: 1.375, label: 'Light (light exercise 1-3 days/week)' },
    moderate: { multiplier: 1.55, label: 'Moderate (moderate exercise 3-5 days/week)' },
    active: { multiplier: 1.725, label: 'Active (hard exercise 6-7 days/week)' },
    extra: { multiplier: 1.9, label: 'Extra Active (very hard exercise/physical job)' }
  };

  const goals = {
    lose: { modifier: -500, label: 'Lose Weight (1 lb/week)' },
    maintain: { modifier: 0, label: 'Maintain Weight' },
    gain: { modifier: 500, label: 'Gain Weight (1 lb/week)' }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateNutrition = () => {
    const { age, gender, height, weight, activity, goal } = formData;
    
    if (!age || !height || !weight) return;

    // BMR Calculation (Mifflin-St Jeor Equation)
    const ageNum = parseInt(age);
    const heightNum = parseInt(height);
    const weightNum = parseInt(weight);
    
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
    } else {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    }

    // Total Daily Energy Expenditure
    const tdee = bmr * activityLevels[activity as keyof typeof activityLevels].multiplier;
    
    // Goal-adjusted calories
    const targetCalories = tdee + goals[goal as keyof typeof goals].modifier;
    
    // Macronutrient breakdown (standard percentages)
    const protein = Math.round((targetCalories * 0.25) / 4); // 25% protein, 4 cal/g
    const carbs = Math.round((targetCalories * 0.45) / 4); // 45% carbs, 4 cal/g
    const fat = Math.round((targetCalories * 0.30) / 9); // 30% fat, 9 cal/g
    
    // BMI Calculation
    const heightInMeters = heightNum / 100;
    const bmi = weightNum / (heightInMeters * heightInMeters);
    
    let bmiCategory = '';
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Normal weight';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    setResults({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories: Math.round(targetCalories),
      protein,
      carbs,
      fat,
      bmi: bmi.toFixed(1),
      bmiCategory
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <CalcIcon className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nutrition Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Calculate your daily caloric needs and macronutrient requirements based on 
            your goals and lifestyle.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age (years)
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="25"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="175"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="70"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Activity Level
                </label>
                <select
                  name="activity"
                  value={formData.activity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {Object.entries(activityLevels).map(([key, value]) => (
                    <option key={key} value={key}>{value.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Goal
                </label>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {Object.entries(goals).map(([key, value]) => (
                    <option key={key} value={key}>{value.label}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={calculateNutrition}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center space-x-2"
              >
                <CalcIcon className="h-5 w-5" />
                <span>Calculate Nutrition</span>
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {results ? (
              <>
                {/* BMI Card */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Target className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-bold text-gray-900">Body Mass Index</h3>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{results.bmi}</div>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      results.bmiCategory === 'Normal weight' ? 'bg-green-100 text-green-800' :
                      results.bmiCategory === 'Underweight' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {results.bmiCategory}
                    </div>
                  </div>
                </div>

                {/* Calories Card */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                    <h3 className="text-xl font-bold text-gray-900">Daily Calories</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">BMR (Base Metabolic Rate)</span>
                      <span className="font-semibold">{results.bmr} cal</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">TDEE (Total Daily Energy)</span>
                      <span className="font-semibold">{results.tdee} cal</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-900 font-medium">Target Calories</span>
                        <span className="text-2xl font-bold text-green-600">{results.targetCalories} cal</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Macronutrients Card */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Daily Macronutrients</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Protein</div>
                        <div className="text-sm text-gray-600">25% of calories</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-red-600">{results.protein}g</div>
                        <div className="text-sm text-gray-500">{results.protein * 4} cal</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Carbohydrates</div>
                        <div className="text-sm text-gray-600">45% of calories</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-blue-600">{results.carbs}g</div>
                        <div className="text-sm text-gray-500">{results.carbs * 4} cal</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Fat</div>
                        <div className="text-sm text-gray-600">30% of calories</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-yellow-600">{results.fat}g</div>
                        <div className="text-sm text-gray-500">{results.fat * 9} cal</div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Calculate Your Nutrition</h3>
                <p className="text-gray-600">
                  Fill in your information on the left to get personalized nutrition recommendations.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Educational Note */}
        <div className="mt-12 bg-blue-50 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <Info className="h-6 w-6 text-blue-600 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">Important Note</h4>
              <p className="text-blue-800 text-sm">
                These calculations provide general estimates based on standard formulas. Individual needs may vary 
                based on metabolism, medical conditions, and other factors. Consult with a healthcare professional 
                or registered dietitian for personalized nutrition advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;