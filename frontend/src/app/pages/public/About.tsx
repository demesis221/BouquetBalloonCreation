import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, Heart, Leaf, Users } from 'lucide-react';

export function About() {
  useEffect(() => {
    document.title = 'About Us - Petal & Stem';
  }, []);

  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every arrangement is crafted with genuine care and attention to detail'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We source only the finest, freshest blooms from trusted growers'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Committed to eco-friendly practices and supporting local suppliers'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with our customers and partners'
    }
  ];

  const stats = [
    { value: '10+', label: 'Years in Business' },
    { value: '5,000+', label: 'Happy Customers' },
    { value: '50+', label: 'Flower Varieties' },
    { value: '100%', label: 'Satisfaction Rate' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1590417898842-e35b0ecfc4fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white max-w-4xl mx-auto px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white drop-shadow-lg">Our Story</h1>
          <p className="text-xl md:text-2xl font-light text-white drop-shadow-md">
            Celebrating life's moments with artistry and elegance since 2016
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="prose prose-lg max-w-none"
        >
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            Petal & Stem began with a simple belief: flowers have the power to transform moments into
            memories. What started as a small studio in Makati has grown into Manila's premier
            destination for premium floral arrangements.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Our founder, Maria Elena, trained with master florists across Europe before returning to the
            Philippines to share her passion for botanical artistry. Today, our team of skilled artisans
            continues that tradition, creating bespoke arrangements that tell your unique story.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            We believe in quality over quantity, sustainability over convenience, and personal connection
            over transaction. Each bouquet that leaves our studio carries our commitment to excellence
            and our dedication to making your moments unforgettable.
          </p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-light text-gray-900 mb-2">{stat.value}</p>
                <p className="text-sm md:text-base text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-4">Our Values</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The principles that guide every arrangement we create
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-medium mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-6">Our Mission</h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              To elevate everyday moments and celebrate life's milestones through exceptional floral
              design, while fostering sustainable practices and meaningful connections within our
              community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-4">Meet Our Artisans</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our team of passionate florists brings decades of combined experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              name: 'Maria Elena Reyes',
              role: 'Founder & Lead Florist',
              description: 'European-trained with 15+ years of experience in botanical design'
            },
            {
              name: 'Carlos Santos',
              role: 'Senior Floral Designer',
              description: 'Specializes in contemporary arrangements and wedding florals'
            },
            {
              name: 'Ana Lopez',
              role: 'Creative Director',
              description: 'Expert in seasonal designs and sustainable sourcing practices'
            }
          ].map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-40 h-40 rounded-full bg-gray-200 mx-auto mb-6" />
              <h3 className="text-xl font-medium mb-1">{member.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{member.role}</p>
              <p className="text-sm text-gray-600">{member.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
