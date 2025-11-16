'use client';

import { ShoppingCart, TrendingUp, Users, Award } from 'lucide-react';

const services = [
  {
    icon: ShoppingCart,
    title: 'Curated Product Selection',
    description: 'Access our handpicked collection of premium products across multiple categories, ensuring quality and value in every purchase.',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    icon: TrendingUp,
    title: 'Market Insights',
    description: 'Stay ahead with our trend analysis and market intelligence, helping you make informed purchasing decisions for your business.',
    color: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    icon: Users,
    title: 'Personalized Service',
    description: 'Experience dedicated support from our retail experts who understand your unique needs and provide tailored recommendations.',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    icon: Award,
    title: 'Quality Guarantee',
    description: 'Shop with confidence knowing every product meets our rigorous quality standards and comes with comprehensive warranty coverage.',
    color: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive retail solutions designed to help your business thrive in today's competitive marketplace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100"
              >
                <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className={`h-8 w-8 ${service.iconColor}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}