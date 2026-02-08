import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Slider from 'react-slick';
import { ArrowRight, Award, Truck, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { Bouquet } from '../../../types';
import { mockBouquets } from '../../../data/mockBouquets';
import { BouquetCard } from '../../components/shop/BouquetCard';
import { Button } from '../../components/ui/button';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const heroSlides = [
  {
    title: 'Crafted with Care',
    subtitle: 'Premium floral arrangements for life\'s special moments',
    images: [
      'https://images.unsplash.com/photo-1647156776850-0923ec49bc90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    title: 'Timeless Elegance',
    subtitle: 'Hand-selected blooms arranged by expert florists',
    images: [
      'https://images.unsplash.com/photo-1759004612201-87c2bad9eb3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1487070183336-b863922373d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  },
  {
    title: 'Express Yourself',
    subtitle: 'Create a custom bouquet that tells your story',
    images: [
      'https://images.unsplash.com/photo-1758524054106-06b11aec385c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1496062031456-07b8f162a322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
    ]
  }
];

function CustomArrow({ className, onClick, direction }: any) {
  return (
    <button
      className={`${className} !w-12 !h-12 !bg-white/90 hover:!bg-white !rounded-full !flex !items-center !justify-center transition-all shadow-lg z-10 before:!content-none ${direction === 'left' ? '!left-4' : '!right-4'}`}
      onClick={onClick}
    >
      {direction === 'left' ? (
        <ChevronLeft className="w-6 h-6 text-gray-900" />
      ) : (
        <ChevronRight className="w-6 h-6 text-gray-900" />
      )}
    </button>
  );
}

export function Home() {
  const [bouquets] = useLocalStorage<Bouquet[]>('bouquets', mockBouquets);
  const featuredBouquets = bouquets.filter((b) => b.featured).slice(0, 6);

  useEffect(() => {
    document.title = 'Petal & Stem - Premium Floral Arrangements';
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    prevArrow: <CustomArrow direction="left" />,
    nextArrow: <CustomArrow direction="right" />
  };

  return (
    <div>
      {/* Hero Carousel */}
      <section className="relative h-screen overflow-hidden">
        <Slider {...sliderSettings} className="h-full">
          {heroSlides.map((slide, index) => (
            <div key={index} className="relative h-screen">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.images[0]})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
              </div>
              <div className="relative h-full flex items-center">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="text-left">
                      <motion.h1
                        key={`title-${index}`}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white drop-shadow-lg"
                      >
                        {slide.title}
                      </motion.h1>
                      <motion.p
                        key={`subtitle-${index}`}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-xl md:text-2xl mb-8 font-light text-white drop-shadow-md"
                      >
                        {slide.subtitle}
                      </motion.p>
                      <motion.div
                        key={`buttons-${index}`}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4"
                      >
                        <Button size="lg" asChild className="bg-white text-black hover:bg-white/90 shadow-xl">
                          <Link to="/shop">
                            Browse Collection
                            <ArrowRight className="ml-2 w-5 h-5" />
                          </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild className="border-2 border-white text-white bg-white/10 hover:bg-white/20 shadow-xl">
                          <Link to="/customize">Create Custom</Link>
                        </Button>
                      </motion.div>
                    </div>

                    {/* Right Image Collage */}
                    <motion.div
                      key={`collage-${index}`}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                      className="grid grid-cols-2 gap-4 h-[600px]"
                    >
                      <div className="space-y-4">
                        <div className="h-[280px] rounded-2xl overflow-hidden">
                          <img src={slide.images[0]} alt="Bouquet 1" className="w-full h-full object-cover" />
                        </div>
                        <div className="h-[300px] rounded-2xl overflow-hidden">
                          <img src={slide.images[1]} alt="Bouquet 2" className="w-full h-full object-cover" />
                        </div>
                      </div>
                      <div className="space-y-4 pt-12">
                        <div className="h-[300px] rounded-2xl overflow-hidden">
                          <img src={slide.images[2]} alt="Bouquet 3" className="w-full h-full object-cover" />
                        </div>
                        <div className="h-[280px] rounded-2xl overflow-hidden">
                          <img src={slide.images[3]} alt="Bouquet 4" className="w-full h-full object-cover" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Featured Bouquets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-4">Featured Collection</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked seasonal favorites, each arrangement a work of art
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBouquets.map((bouquet, index) => (
            <BouquetCard key={bouquet.id} bouquet={bouquet} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="outline" asChild>
            <Link to="/shop">View All Bouquets</Link>
          </Button>
        </motion.div>
      </section>

      {/* Quality Promise */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light mb-4">The Petal & Stem Promise</h2>
            <p className="text-lg text-gray-600">Uncompromising quality in every detail</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Award,
                title: 'Premium Quality',
                description: 'Only the finest, freshest blooms sourced from trusted growers'
              },
              {
                icon: Truck,
                title: 'Same-Day Delivery',
                description: 'Order before 2 PM for same-day delivery across Metro Manila'
              },
              {
                icon: Clock,
                title: '7-Day Freshness',
                description: 'Guaranteed freshness for up to 7 days with proper care'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-white border border-gray-200 flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Bouquet CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Design Your Dream Bouquet</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Choose your favorite flowers, wrapping, and ribbon to create a truly personal arrangement
            </p>
            <Button size="lg" asChild className="bg-white text-gray-900 hover:bg-gray-100">
              <Link to="/customize">
                Start Creating
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light mb-4">Loved by Our Customers</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: 'The quality is unmatched. Every bouquet I\'ve ordered has been absolutely stunning.',
                author: 'Maria Santos',
                role: 'Regular Customer'
              },
              {
                text: 'Perfect for our wedding. The team made our floral dreams come true with such care.',
                author: 'John & Anna',
                role: 'Wedding Clients'
              },
              {
                text: 'Beautiful arrangements and reliable delivery. My go-to for all special occasions.',
                author: 'Carlos Reyes',
                role: 'Corporate Client'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-200"
              >
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-medium text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
