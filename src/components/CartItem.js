import React from 'react';
import { motion } from 'framer-motion';
import { Minus, X, Plus } from 'lucide-react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <motion.div
      layout
      className="flex items-center gap-4 p-4 bg-white/90 backdrop-blur-sm border border-orange-200/50 rounded-2xl mb-3"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900">{item.name}</h4>
        <p className="text-orange-600 font-bold">${item.price}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="p-2 text-gray-500 hover:text-orange-500"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="p-2 text-gray-500 hover:text-orange-500"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          onClick={() => onRemove(item.id)}
          className="p-2 text-red-500 hover:bg-red-100 rounded-full"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default CartItem;