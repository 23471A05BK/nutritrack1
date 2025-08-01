import React from 'react';
import { Crown, Check, Star, Zap, Shield, Users, BarChart3, Calendar, BookOpen, Heart } from 'lucide-react';

const Premium = () => {
  const plans = [
    {
      name: 'Basic',
      price: 'Free',
      period: 'Forever',
      description: 'Perfect for getting started with nutrition tracking',
      features: [
        'Basic nutrition calculator',
        'Limited recipe access (10/month)',
        'Basic meal planning',
        'Community access',
        'Standard support'
      ],
      limitations: [
        'Limited features',
        'Basic analytics',
        'No expert consultations'
      ],
      buttonText: 'Current Plan',
      buttonStyle: 'bg-gray-200 text-gray-700 cursor-not-allowed',
      popular: false
    },
    {
      name: 'Pro',
      price: '$9.99',
      period: 'per month',
      description: 'Advanced features for serious nutrition enthusiasts',
      features: [
        'Advanced nutrition calculator',
        'Unlimited recipe access',
        'AI-powered meal planning',
        'Detailed progress analytics',
        'Priority community access',
        'Email support',
        'Custom goal setting',
        'Barcode scanner',
        'Export data'
      ],
      limitations: [],
      buttonText: 'Upgrade to Pro',
      buttonStyle: 'bg-green-600 text-white hover:bg-green-700',
      popular: true
    },
    {
      name: 'Expert',
      price: '$19.99',
      period: 'per month',
      description: 'Complete nutrition solution with expert guidance',
      features: [
        'Everything in Pro',
        'Personal nutrition consultant',
        'Custom meal plans by dietitians',
        'Advanced health analytics',
        'Video consultations (2/month)',
        'Priority support',
        'White-label reports',
        'API access',
        'Team collaboration tools'
      ],
      limitations: [],
      buttonText: 'Go Expert',
      buttonStyle: 'bg-purple-600 text-white hover:bg-purple-700',
      popular: false
    }
  ];

  const premiumFeatures = [
    {
      icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
      title: 'Advanced Analytics',
      description: 'Detailed insights into your nutrition patterns, trends, and progress with interactive charts and reports.'
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: 'Expert Consultations',
      description: 'One-on-one sessions with certified nutritionists and dietitians to optimize your health journey.'
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-600" />,
      title: 'AI-Powered Recommendations',
      description: 'Smart meal suggestions and nutrition advice powered by machine learning algorithms.'
    },
    {
      icon: <Calendar className="h-8 w-8 text-purple-600" />,
      title: 'Advanced Meal Planning',
      description: 'Automated meal planning with shopping lists, prep instructions, and nutritional optimization.'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-indigo-600" />,
      title: 'Unlimited Recipe Access',
      description: 'Access to our complete database of 10,000+ healthy recipes with detailed nutritional information.'
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: 'Priority Support',
      description: '24/7 priority customer support with dedicated account management and faster response times.'
    }
  ];

  const testimonials = [
    {
      name: 'Jennifer Martinez',
      role: 'Pro User',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      content: 'The Pro plan transformed my approach to nutrition. The AI recommendations are spot-on!',
      rating: 5
    },
    {
      name: 'David Thompson',
      role: 'Expert User',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
      content: 'Having a personal nutrition consultant has been game-changing for my fitness goals.',
      rating: 5
    },
    {
      name: 'Lisa Chen',
      role: 'Pro User',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
      content: 'The detailed analytics help me understand my eating patterns like never before.',
      rating: 5
    }
  ];

  const faqs = [
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. Your premium features will remain active until the end of your current billing period.'
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial for both Pro and Expert plans. No credit card required to start.'
    },
    {
      question: 'What happens to my data if I downgrade?',
      answer: 'Your data is always safe with us. If you downgrade, you\'ll retain access to all your historical data, but some premium features will be limited.'
    },
    {
      question: 'Do you offer student discounts?',
      answer: 'Yes, we offer a 50% discount for students with a valid .edu email address. Contact our support team to apply.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 professional:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Crown className="h-16 w-16 text-yellow-500" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-6">
            Unlock Your Full Potential
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300 max-w-3xl mx-auto">
            Take your nutrition journey to the next level with premium features, 
            expert guidance, and advanced analytics designed for serious health enthusiasts.
          </p>
        </div>

        {/* Pricing Plans */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div key={index} className={`relative bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-2xl shadow-xl p-8 ${
              plan.popular ? 'ring-4 ring-green-500 transform scale-105' : ''
            }`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white professional:text-slate-100">
                    {plan.price}
                  </span>
                  {plan.period !== 'Forever' && (
                    <span className="text-gray-600 dark:text-gray-400 ml-2">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 professional:text-slate-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${plan.buttonStyle}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Premium Features */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
              Premium Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 professional:text-slate-300">
              Discover what makes our premium plans worth the investment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {premiumFeatures.map((feature, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
              What Our Premium Users Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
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
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white professional:text-slate-100 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 professional:bg-slate-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white professional:text-slate-100 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 professional:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 dark:from-green-700 dark:to-blue-700 professional:from-emerald-600 professional:to-indigo-600 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Health?
          </h2>
          <p className="text-xl text-green-100 dark:text-green-200 professional:text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already upgraded to premium and achieved their health goals faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 dark:text-green-700 professional:text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-lg">
              Start 14-Day Free Trial
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-all duration-200">
              Compare Plans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;