import React, { useState } from 'react';
import { TrendingUp, Calendar, Target, Award, BarChart3, Activity, Scale, Zap } from 'lucide-react';

const Progress = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const periods = [
    { id: 'week', name: '7 Days' },
    { id: 'month', name: '30 Days' },
    { id: 'quarter', name: '3 Months' },
    { id: 'year', name: '1 Year' }
  ];

  const progressStats = [
    { 
      label: 'Weight Change', 
      value: '-3.2 kg', 
      change: '-2.1%', 
      icon: Scale, 
      color: 'green',
      trend: 'down'
    },
    { 
      label: 'Avg Daily Calories', 
      value: '2,150', 
      change: '+5.2%', 
      icon: Zap, 
      color: 'blue',
      trend: 'up'
    },
    { 
      label: 'Goals Met', 
      value: '85%', 
      change: '+12%', 
      icon: Target, 
      color: 'purple',
      trend: 'up'
    },
    { 
      label: 'Active Days', 
      value: '28/30', 
      change: '+8 days', 
      icon: Activity, 
      color: 'orange',
      trend: 'up'
    }
  ];

  const weeklyData = [
    { day: 'Mon', calories: 2100, protein: 140, carbs: 250, fat: 70, weight: 72.5 },
    { day: 'Tue', calories: 2200, protein: 150, carbs: 260, fat: 75, weight: 72.3 },
    { day: 'Wed', calories: 2050, protein: 135, carbs: 240, fat: 68, weight: 72.1 },
    { day: 'Thu', calories: 2180, protein: 145, carbs: 255, fat: 72, weight: 72.0 },
    { day: 'Fri', calories: 2250, protein: 155, carbs: 270, fat: 78, weight: 71.8 },
    { day: 'Sat', calories: 2300, protein: 160, carbs: 280, fat: 80, weight: 71.6 },
    { day: 'Sun', calories: 2150, protein: 142, carbs: 250, fat: 71, weight: 71.4 }
  ];

  const achievements = [
    {
      title: 'Consistency Champion',
      description: 'Logged meals for 30 consecutive days',
      icon: '🏆',
      date: '2 days ago',
      color: 'yellow'
    },
    {
      title: 'Protein Power',
      description: 'Met protein goals for 7 days straight',
      icon: '💪',
      date: '1 week ago',
      color: 'red'
    },
    {
      title: 'Hydration Hero',
      description: 'Drank 8+ glasses of water daily',
      icon: '💧',
      date: '2 weeks ago',
      color: 'blue'
    },
    {
      title: 'Veggie Victory',
      description: 'Ate 5+ servings of vegetables daily',
      icon: '🥬',
      date: '3 weeks ago',
      color: 'green'
    }
  ];

  const nutritionTrends = [
    { name: 'Calories', current: 2150, target: 2200, percentage: 97.7, color: 'blue' },
    { name: 'Protein', current: 145, target: 150, percentage: 96.7, color: 'red' },
    { name: 'Carbs', current: 255, target: 275, percentage: 92.7, color: 'yellow' },
    { name: 'Fat', current: 72, target: 75, percentage: 96.0, color: 'purple' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 professional:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
            Progress Tracking
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300 max-w-3xl mx-auto">
            Monitor your health journey with detailed analytics, trends, and achievements. 
            Track your progress and stay motivated on your path to better nutrition.
          </p>
        </div>

        {/* Period Selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-lg p-1 shadow-lg">
            {periods.map(period => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  selectedPeriod === period.id
                    ? 'bg-green-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {period.name}
              </button>
            ))}
          </div>
        </div>

        {/* Progress Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {progressStats.map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp className={`h-4 w-4 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                  <span>{stat.change}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white professional:text-slate-100">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Charts Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weight Progress Chart */}
            <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6">
                Weight Progress
              </h2>
              <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-16 w-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Interactive weight chart would be displayed here</p>
                  <div className="mt-4 flex justify-center space-x-8">
                    {weeklyData.slice(-4).map((data, index) => (
                      <div key={index} className="text-center">
                        <div className="text-sm text-gray-500">{data.day}</div>
                        <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                          {data.weight}kg
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Nutrition Trends */}
            <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6">
                Nutrition Trends
              </h2>
              <div className="space-y-6">
                {nutritionTrends.map((trend, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {trend.name}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {trend.current}/{trend.target} {trend.name === 'Calories' ? 'cal' : 'g'}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`bg-${trend.color}-600 h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${Math.min(trend.percentage, 100)}%` }}
                      ></div>
                    </div>
                    <div className="text-right text-xs text-gray-500 mt-1">
                      {trend.percentage.toFixed(1)}% of target
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6">
                Weekly Overview
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b dark:border-gray-700">
                      <th className="text-left py-2 text-gray-600 dark:text-gray-400">Day</th>
                      <th className="text-right py-2 text-gray-600 dark:text-gray-400">Calories</th>
                      <th className="text-right py-2 text-gray-600 dark:text-gray-400">Protein</th>
                      <th className="text-right py-2 text-gray-600 dark:text-gray-400">Carbs</th>
                      <th className="text-right py-2 text-gray-600 dark:text-gray-400">Fat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {weeklyData.map((data, index) => (
                      <tr key={index} className="border-b dark:border-gray-700 last:border-b-0">
                        <td className="py-3 font-medium text-gray-900 dark:text-white">{data.day}</td>
                        <td className="py-3 text-right text-gray-600 dark:text-gray-400">{data.calories}</td>
                        <td className="py-3 text-right text-gray-600 dark:text-gray-400">{data.protein}g</td>
                        <td className="py-3 text-right text-gray-600 dark:text-gray-400">{data.carbs}g</td>
                        <td className="py-3 text-right text-gray-600 dark:text-gray-400">{data.fat}g</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Achievements */}
            <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6 flex items-center space-x-2">
                <Award className="h-5 w-5 text-yellow-500" />
                <span>Recent Achievements</span>
              </h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 professional:bg-slate-700 rounded-lg">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white professional:text-slate-100 text-sm">
                        {achievement.title}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                        {achievement.description}
                      </p>
                      <p className="text-xs text-gray-500">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Goals Summary */}
            <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6 flex items-center space-x-2">
                <Target className="h-5 w-5 text-green-600" />
                <span>Current Goals</span>
              </h3>
              <div className="space-y-4">
                <div className="p-3 bg-green-50 dark:bg-green-900/20 professional:bg-emerald-900/20 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Weight Loss</span>
                    <span className="text-sm text-green-600 dark:text-green-400">On Track</span>
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Target: -5kg by March</div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                    <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '64%' }}></div>
                  </div>
                </div>
                
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 professional:bg-indigo-900/20 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Daily Steps</span>
                    <span className="text-sm text-blue-600 dark:text-blue-400">8,500/10,000</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 professional:bg-violet-900/20 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Water Intake</span>
                    <span className="text-sm text-purple-600 dark:text-purple-400">7/8 glasses</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                    <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '87.5%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 professional:from-emerald-900/20 professional:to-indigo-900/20 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
                This Month
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Meals Logged</span>
                  <span className="font-semibold text-gray-900 dark:text-white">89</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Recipes Tried</span>
                  <span className="font-semibold text-gray-900 dark:text-white">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Avg Sleep</span>
                  <span className="font-semibold text-gray-900 dark:text-white">7.2h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Workout Days</span>
                  <span className="font-semibold text-gray-900 dark:text-white">18</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;