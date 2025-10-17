import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ShoppingCart } from 'lucide-react';

const Header = ({ cartLength = 0, onCartClick }) => {
  return (
    <motion.header
      className="bg-white/90 backdrop-blur-xl sticky top-0 z-40 border-b border-orange-200/50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="https://utfs.io/f/5BN0V4mlt4NUEzdfj6STjStYw39clWPIy7825DNfUhxLdr0J"
              alt="Oscar's Tenders Logo"
              className="w-12 h-12 rounded-full object-cover"
            />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Oscar's Tenders
            </h1>
          </motion.div>
          <div className="flex items-center gap-4">
            <motion.button
              onClick={onCartClick}
              className="relative p-2 text-orange-500 hover:text-red-500 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-6 h-6" />
              {cartLength > 0 && (
                <motion.span
                  className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  {cartLength}
                </motion.span>
              )}
            </motion.button>
            <button className="md:hidden p-2">
              <Menu className="w-6 h-6 text-orange-500" />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;