'use client';

import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Store Owner',
    company: 'Urban Boutique',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'RetailHub transformed our inventory management. The quality of products and service is consistently exceptional.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Retail Manager',
    company: 'Tech Corner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    quote: 'Outstanding selection and support. Our customers love the products we source through RetailHub.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Business Owner',
    company: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    quote: 'The personalized service and market insights have been invaluable for growing our business.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    role: 'Procurement Director',
    company: 'Metro Retail',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    quote: 'Reliable, professional, and always delivering on promises. RetailHub is our trusted partner.',
    rating: 5,
  },
  {
    name: 'Lisa Anderson',
    role: 'Shop Manager',
    company: 'Fashion Forward',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    quote: 'The quality guarantee gives us peace of mind. Our return rate dropped significantly since partnering with RetailHub.',
    rating: 5,
  },
  {
    name: 'James Wilson',
    role: 'CEO',
    company: 'Premium Goods Co.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    quote: 'From product selection to delivery, everything is seamless. RetailHub understands the retail business.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of satisfied retailers who trust RetailHub for their business success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 ring-4 ring-blue-100"
                />
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm text-blue-600 font-semibold">{testimonial.company}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed italic">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}