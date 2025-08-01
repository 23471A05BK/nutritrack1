import React, { useState } from 'react';
import { Users, MessageCircle, Heart, Share2, Trophy, Star, Plus, Filter, Search } from 'lucide-react';

const Community = () => {
  const [selectedTab, setSelectedTab] = useState('feed');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'feed', name: 'Community Feed', icon: MessageCircle },
    { id: 'challenges', name: 'Challenges', icon: Trophy },
    { id: 'groups', name: 'Groups', icon: Users },
    { id: 'experts', name: 'Expert Tips', icon: Star }
  ];

  const posts = [
    {
      id: 1,
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
        badge: 'Nutrition Enthusiast'
      },
      content: 'Just completed my 30-day meal prep challenge! Lost 3kg and feeling amazing. The quinoa bowls were a game-changer 🥗',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500',
      likes: 24,
      comments: 8,
      time: '2 hours ago',
      tags: ['MealPrep', 'WeightLoss', 'Healthy']
    },
    {
      id: 2,
      user: {
        name: 'Mike Chen',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
        badge: 'Fitness Coach'
      },
      content: 'Pro tip: Add chia seeds to your morning smoothie for extra fiber and omega-3s. Your gut will thank you! 💪',
      likes: 45,
      comments: 12,
      time: '4 hours ago',
      tags: ['Tips', 'Smoothies', 'Nutrition']
    },
    {
      id: 3,
      user: {
        name: 'Emily Davis',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
        badge: 'Registered Dietitian'
      },
      content: 'Myth buster: Carbs are not the enemy! Your brain needs glucose to function properly. Choose complex carbs like oats, quinoa, and sweet potatoes 🧠',
      likes: 67,
      comments: 23,
      time: '6 hours ago',
      tags: ['MythBuster', 'Carbs', 'Education']
    }
  ];

  const challenges = [
    {
      id: 1,
      title: '7-Day Hydration Challenge',
      description: 'Drink 8 glasses of water daily for a week',
      participants: 1247,
      daysLeft: 3,
      reward: '50 points',
      difficulty: 'Easy',
      image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      title: 'Plant-Based Week',
      description: 'Try plant-based meals for 7 consecutive days',
      participants: 892,
      daysLeft: 5,
      reward: '100 points',
      difficulty: 'Medium',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      title: 'Sugar-Free February',
      description: 'Eliminate added sugars for the entire month',
      participants: 2156,
      daysLeft: 12,
      reward: '200 points',
      difficulty: 'Hard',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const groups = [
    {
      id: 1,
      name: 'Meal Prep Masters',
      members: 3420,
      description: 'Share meal prep ideas, recipes, and tips',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'Meal Planning'
    },
    {
      id: 2,
      name: 'Keto Community',
      members: 2890,
      description: 'Support and recipes for ketogenic lifestyle',
      image: 'https://images.pexels.com/photos/1516415/pexels-photo-1516415.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'Diet Specific'
    },
    {
      id: 3,
      name: 'Plant-Based Warriors',
      members: 4567,
      description: 'Vegan and vegetarian nutrition support',
      image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'Lifestyle'
    },
    {
      id: 4,
      name: 'Fitness Nutrition',
      members: 1876,
      description: 'Nutrition for athletes and fitness enthusiasts',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'Sports'
    }
  ];

  const expertTips = [
    {
      id: 1,
      expert: {
        name: 'Dr. Lisa Rodriguez',
        title: 'Clinical Nutritionist',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      tip: 'Timing matters: Eat protein within 30 minutes after your workout to maximize muscle recovery and growth.',
      category: 'Sports Nutrition',
      likes: 156
    },
    {
      id: 2,
      expert: {
        name: 'Prof. James Wilson',
        title: 'Registered Dietitian',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      tip: 'The 80/20 rule: Focus on eating nutritiously 80% of the time, and allow yourself flexibility for the remaining 20%.',
      category: 'General Health',
      likes: 203
    },
    {
      id: 3,
      expert: {
        name: 'Dr. Maria Santos',
        title: 'Functional Medicine Doctor',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      tip: 'Gut health is key: Include fermented foods like yogurt, kefir, and sauerkraut to support your microbiome.',
      category: 'Digestive Health',
      likes: 189
    }
  ];

  const renderContent = () => {
    switch (selectedTab) {
      case 'feed':
        return (
          <div className="space-y-6">
            {/* Create Post */}
            <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-4">
                <img 
                  src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50" 
                  alt="Your avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <button className="w-full text-left p-3 bg-gray-100 dark:bg-gray-700 professional:bg-slate-700 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    Share your nutrition journey...
                  </button>
                </div>
                <button className="bg-green-600 dark:bg-green-500 professional:bg-emerald-600 text-white p-2 rounded-lg hover:bg-green-700 dark:hover:bg-green-600 professional:hover:bg-emerald-700 transition-colors">
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Posts */}
            {posts.map(post => (
              <div key={post.id} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <img 
                    src={post.user.avatar} 
                    alt={post.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white professional:text-slate-100">
                      {post.user.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{post.user.badge} • {post.time}</p>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 professional:text-slate-300 mb-4">
                  {post.content}
                </p>
                
                {post.image && (
                  <img 
                    src={post.image} 
                    alt="Post content"
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                )}
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-green-100 dark:bg-green-900/30 professional:bg-emerald-900/30 text-green-800 dark:text-green-300 professional:text-emerald-300 px-2 py-1 rounded-full text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t dark:border-gray-700">
                  <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors">
                      <Heart className="h-5 w-5" />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                      <MessageCircle className="h-5 w-5" />
                      <span>{post.comments}</span>
                    </button>
                  </div>
                  <button className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );

      case 'challenges':
        return (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map(challenge => (
              <div key={challenge.id} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                <img 
                  src={challenge.image} 
                  alt={challenge.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white professional:text-slate-100">
                      {challenge.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      challenge.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                      challenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300 text-sm mb-4">
                    {challenge.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <span>{challenge.participants} participants</span>
                    <span>{challenge.daysLeft} days left</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 dark:text-green-400 font-medium">
                      Reward: {challenge.reward}
                    </span>
                    <button className="bg-green-600 dark:bg-green-500 professional:bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 dark:hover:bg-green-600 professional:hover:bg-emerald-700 transition-colors text-sm">
                      Join Challenge
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'groups':
        return (
          <div className="grid md:grid-cols-2 gap-6">
            {groups.map(group => (
              <div key={group.id} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src={group.image} 
                    alt={group.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white professional:text-slate-100">
                      {group.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {group.members.toLocaleString()} members
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300 text-sm mb-4">
                  {group.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="bg-blue-100 dark:bg-blue-900/30 professional:bg-indigo-900/30 text-blue-800 dark:text-blue-300 professional:text-indigo-300 px-3 py-1 rounded-full text-xs">
                    {group.category}
                  </span>
                  <button className="bg-green-600 dark:bg-green-500 professional:bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 dark:hover:bg-green-600 professional:hover:bg-emerald-700 transition-colors text-sm">
                    Join Group
                  </button>
                </div>
              </div>
            ))}
          </div>
        );

      case 'experts':
        return (
          <div className="space-y-6">
            {expertTips.map(tip => (
              <div key={tip.id} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src={tip.expert.avatar} 
                    alt={tip.expert.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white professional:text-slate-100">
                      {tip.expert.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{tip.expert.title}</p>
                  </div>
                  <span className="bg-yellow-100 dark:bg-yellow-900/30 professional:bg-amber-900/30 text-yellow-800 dark:text-yellow-300 professional:text-amber-300 px-3 py-1 rounded-full text-xs">
                    {tip.category}
                  </span>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 professional:text-slate-300 mb-4 text-lg leading-relaxed">
                  💡 {tip.tip}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t dark:border-gray-700">
                  <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors">
                    <Heart className="h-5 w-5" />
                    <span>{tip.likes}</span>
                  </button>
                  <button className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 professional:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
            Community Hub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300 max-w-3xl mx-auto">
            Connect with fellow nutrition enthusiasts, share your journey, join challenges, 
            and learn from certified experts in our supportive community.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center mb-8">
          <div className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-lg p-1 shadow-lg">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors ${
                  selectedTab === tab.id
                    ? 'bg-green-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        {(selectedTab === 'groups' || selectedTab === 'experts') && (
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={`Search ${selectedTab}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white professional:bg-slate-800 professional:border-slate-600 professional:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Community;