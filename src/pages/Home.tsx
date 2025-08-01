import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Users, Award, Calculator, Apple, Calendar, Star, TrendingUp, Shield, Heart, Zap, BookOpen } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Calculator className="h-8 w-8 text-green-600" />,
      title: 'Nutrition Calculator',
      description: 'Calculate your daily nutritional needs based on your goals and lifestyle.'
    },
    {
      icon: <Apple className="h-8 w-8 text-green-600" />,
      title: 'Nutrient Database',
      description: 'Explore comprehensive information about vitamins, minerals, and macronutrients.'
    },
    {
      icon: <Calendar className="h-8 w-8 text-green-600" />,
      title: 'Meal Planning',
      description: 'Plan your meals and track your nutrition intake with our smart planner.'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: 'Recipe Database',
      description: 'Access thousands of healthy recipes with detailed nutritional information.'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: 'Progress Tracking',
      description: 'Monitor your health journey with detailed analytics and progress reports.'
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: 'Community Support',
      description: 'Connect with like-minded individuals and share your health journey.'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Active Users' },
    { number: '1M+', label: 'Meals Tracked' },
    { number: '500+', label: 'Nutrients Analyzed' },
    { number: '95%', label: 'Success Rate' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Fitness Enthusiast',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'NutriTrack has completely transformed my approach to nutrition. The meal planning feature is incredible!',
      rating: 5
    },
    {
      name: 'Mike Chen',
      role: 'Professional Athlete',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'As an athlete, precise nutrition tracking is crucial. This platform gives me everything I need.',
      rating: 5
    },
    {
      name: 'Emily Davis',
      role: 'Nutritionist',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'I recommend NutriTrack to all my clients. The scientific approach and user-friendly interface are perfect.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen dark:bg-gray-900 professional:bg-slate-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-blue-900 professional:from-slate-800 professional:via-slate-900 professional:to-indigo-900 py-20 px-4">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-5"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center relative z-10">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6 leading-tight">
              Transform Your Health with
              <span className="text-green-600 dark:text-green-400 professional:text-emerald-400 block">Smart Nutrition</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover the power of personalized nutrition. Track your intake, plan your meals, 
              and achieve your health goals with our comprehensive nutrition platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/calculator"
                className="bg-green-600 dark:bg-green-500 professional:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 dark:hover:bg-green-600 professional:hover:bg-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/nutrients"
                className="border-2 border-green-600 dark:border-green-400 professional:border-emerald-400 text-green-600 dark:text-green-400 professional:text-emerald-400 px-8 py-4 rounded-xl font-semibold hover:bg-green-600 dark:hover:bg-green-500 professional:hover:bg-emerald-600 hover:text-white transition-all duration-200"
              >
                Explore Nutrients
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white dark:bg-gray-800 professional:bg-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 dark:text-green-400 professional:text-emerald-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 professional:text-slate-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 dark:bg-gray-900 professional:bg-slate-900 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
              Everything You Need for Better Nutrition
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300 max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools you need to make informed 
              decisions about your nutrition and health.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 professional:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white dark:bg-gray-800 professional:bg-slate-800 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300 max-w-2xl mx-auto">
              Join thousands of satisfied users who have transformed their health with NutriTrack.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-700 professional:bg-slate-700 p-8 rounded-2xl">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 professional:text-slate-300 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white professional:text-slate-100">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 professional:text-slate-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50 dark:bg-gray-900 professional:bg-slate-900 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6">
                Why Choose NutriTrack?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Target className="h-6 w-6 text-green-600 dark:text-green-400 professional:text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white professional:text-slate-100 mb-2">Personalized Approach</h3>
                    <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300">Tailored nutrition plans based on your unique goals, preferences, and lifestyle.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Shield className="h-6 w-6 text-green-600 dark:text-green-400 professional:text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white professional:text-slate-100 mb-2">Expert-Backed</h3>
                    <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300">All recommendations are based on the latest nutritional science and research.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Award className="h-6 w-6 text-green-600 dark:text-green-400 professional:text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white professional:text-slate-100 mb-2">Proven Results</h3>
                    <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300">Join thousands of users who have successfully improved their health with our platform.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 professional:from-emerald-900/20 professional:to-indigo-900/20 p-8 rounded-2xl">
              <img 
                src="https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Healthy nutrition" 
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 dark:from-green-700 dark:to-blue-700 professional:from-emerald-600 professional:to-indigo-600 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Health Journey?
          </h2>
          <p className="text-xl text-green-100 dark:text-green-200 professional:text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already transforming their health with our 
            comprehensive nutrition platform.
          </p>
          <Link
            to="/calculator"
            className="bg-white text-green-600 dark:text-green-700 professional:text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
          >
            <span>Get Started Today</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;