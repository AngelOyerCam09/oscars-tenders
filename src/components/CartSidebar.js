import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, X, Trash2 } from 'lucide-react';
import CartItem from './CartItem';
import ConfirmModal from './ConfirmModal';

const CartSidebar = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemove, onClearCart, total }) => {
  const [showModal, setShowModal] = React.useState(false);

  const handleConfirm = () => {
    onClearCart();
    setShowModal(false);
  };

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        className="fixed inset-0 bg-black/50 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        exit={{ opacity: 0 }}
      />
      <motion.aside
        className="fixed left-0 top-0 h-full w-96 bg-white/95 backdrop-blur-xl border-r border-orange-200/50 shadow-2xl z-50 overflow-y-auto"
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-6 h-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-gray-900">Tu Carrito</h2>
            </div>
            <button onClick={onClose} className="p-3 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-gray-600 text-lg font-medium">Tu carrito está vacío. ¡Ve al menú y agrega algo delicioso!</p>
            </motion.div>
          ) : (
            <>
              <div className="space-y-4 mb-8 max-h-[60vh] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-orange-300 scrollbar-track-orange-100 scrollbar-thumb-rounded scrollbar-track-rounded" style={{
                scrollbarWidth: 'thin',
                scrollbarColor: '#fdba74 #fef3c7'
              }}>
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={onUpdateQuantity}
                    onRemove={onRemove}
                  />
                ))}
              </div>
              <motion.div 
                className="bg-gradient-to-b from-orange-50 to-red-50 border-t border-orange-200/50 p-6 rounded-2xl sticky bottom-0 backdrop-blur-md"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Total a Pagar</h3>
                <div className="flex justify-between items-center text-xl mb-6">
                  <span className="text-gray-700 font-medium">Subtotal:</span>
                  <span className="font-bold text-orange-600 text-2xl">${total}</span>
                </div>
                <div className="flex gap-4">
                  <motion.button
                    onClick={onClearCart}
                    className="flex-1 p-4 bg-gray-200 text-gray-700 rounded-2xl font-semibold hover:bg-gray-300 transition-all flex items-center justify-center gap-2 text-sm"
                    whileHover={{ scale: 1.02 }}
                  >
                    <Trash2 className="w-5 h-5" />
                    Limpiar
                  </motion.button>
                  <motion.button
                    onClick={() => setShowModal(true)}
                    className="flex-1 p-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Confirmar Pedido
                  </motion.button>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </motion.aside>
      <ConfirmModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        cartItems={cartItems}
        total={total}
        onConfirm={handleConfirm}
      />
    </>
  );
};

export default CartSidebar;