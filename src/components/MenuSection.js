import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '../mock/products';

const MenuSection = ({ onAddToCart }) => {
  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.h2 className="text-4xl font-bold text-center text-gray-900 mb-12 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          Menú 
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default MenuSection;