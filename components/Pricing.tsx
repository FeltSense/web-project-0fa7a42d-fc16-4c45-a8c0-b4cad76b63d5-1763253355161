'use client';

import { Check, Zap } from 'lucide-react';

const features = [
  'Access to premium product catalog',
  'Dedicated account manager',
  'Real-time inventory updates',
  'Priority customer support',
  'Market trend analysis reports',
  'Flexible payment terms',
  'Quality guarantee on all products',
  'Same-day order processing',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get started with our comprehensive retail solution today. No hidden fees, no surprises.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-blue-100">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
              <div className="inline-flex items-center space-x-2 bg-blue-500 px-4 py-2 rounded-full mb-4">
                <Zap className="h-5 w-5 text-white" />
                <span className="text-white font-semibold">Most Popular</span>
              </div>
              <h3 className="text-4xl font-bold text-white mb-2">Professional Plan</h3>
              <p className="text-blue-100 text-lg">Everything you need to succeed</p>
            </div>

            <div className="p-12">
              <div className="text-center mb-10">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-6xl font-bold text-gray-900">$29</span>
                  <span className="text-2xl text-gray-600 ml-2">/month</span>
                </div>
                <p className="text-gray-600 text-lg">Billed monthly, cancel anytime</p>
              </div>

              <div className="space-y-4 mb-10">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                        <Check className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                    <p className="ml-4 text-gray-700 text-lg">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <a
                  href="https://buy.stripe.com/test_dR6eVa00s8BkeqCfYZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 text-white text-center px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  Start Your Free Trial
                </a>
                <p className="text-center text-sm text-gray-500">
                  No credit card required for 14-day trial
                </p>
              </div>

              <div className="mt-10 pt-10 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-8 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <span>Cancel Anytime</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <span>24/7 Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg mb-4">Trusted by over 500+ retail businesses worldwide</p>
            <div className="flex justify-center items-center space-x-4 text-sm text-gray-500">
              <span>⭐⭐⭐⭐⭐</span>
              <span>4.9/5 average rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}