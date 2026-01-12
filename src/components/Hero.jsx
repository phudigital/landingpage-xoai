import React from 'react';
import { ShoppingCart, Edit3 } from 'lucide-react';
import { getImageUrl, formatPrice } from '../lib/pocketbase';

const Hero = ({ data, isAdmin, onEdit }) => {
  if (!data) return null;

  const heroImageUrl = data.hero_image ? getImageUrl(data, data.hero_image) : '';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {heroImageUrl && (
          <img
            src={heroImageUrl}
            alt={data.hero_title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-mango-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-leaf-400/20 rounded-full blur-3xl animate-pulse-slow"></div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          {data.hero_title}
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 font-light">
          {data.hero_description}
        </p>

        {/* Price Display */}
        <div className="glass rounded-3xl p-8 max-w-md mx-auto mb-8 border border-white/20">
          <p className="text-mango-200 text-sm uppercase tracking-wider mb-2">
            Giá chỉ từ
          </p>
          <p className="text-5xl md:text-6xl font-bold text-gradient-light mb-2">
            {formatPrice(data.price_per_kg)}
          </p>
          <p className="text-white/80 text-lg">
            / kg
          </p>
        </div>

        {/* CTA Button */}
        <a
          href={data.cta_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-gradient-to-r from-mango-500 to-mango-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-mango-500/50 hover:scale-105 transition-all duration-300"
        >
          <ShoppingCart className="w-6 h-6" />
          Đặt Hàng Ngay
        </a>

        {/* Quick Edit Button (Admin Only) */}
        {isAdmin && (
          <button
            onClick={onEdit}
            className="fixed top-6 right-6 z-50 bg-white text-leaf-700 p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
            title="Chỉnh sửa nhanh"
          >
            <Edit3 className="w-6 h-6" />
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              Chỉnh sửa nhanh
            </span>
          </button>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
