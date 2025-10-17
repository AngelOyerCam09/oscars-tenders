import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check, Copy } from 'lucide-react';

const ConfirmModal = ({ isOpen, onClose, cartItems, total, onConfirm }) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;

  const accountNumber = '85108524152';
  const message = `¡Pedido recibido!\n\n${cartItems.map(item => `${item.quantity}x ${item.name} - $${item.price * item.quantity}`).join('\n')}\n\nTotal: $${total}\n\nRecoge en 3 horas. Transfiere a ${accountNumber}.`;

  const whatsappNumber = '8445349337'; // ¡CAMBIA ESTE NÚMERO POR EL REAL DE OSCAR'S TENDERS!
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
; // Reemplaza con número real de WhatsApp del negocio

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-3xl p-8 max-w-md w-full mx-4 relative"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
          <X className="w-6 h-6" />
        </button>
        <div className="text-center mb-6">
          <motion.div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <Check className="w-8 h-8 text-green-500" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirmar Pedido</h2>
          <p className="text-orange-600 font-semibold">Tienes 3 horas para recogerlo y hacer la transferencia bancaria a la cuenta <span className="font-mono bg-gray-100 px-2 py-1 rounded text-sm flex items-center gap-1 justify-center mx-auto max-w-max"><span className="font-bold">{accountNumber}</span> <button onClick={handleCopy} className="ml-1 p-1 hover:bg-gray-200 rounded"><Copy className="w-4 h-4" /></button> {copied && <span className="text-green-500 text-xs">¡Copiado!</span>}</span>. Si no se realiza, el pedido será cancelado.</p>
          <p className="text-sm text-gray-600 mt-2">Total: <span className="font-bold text-orange-600">${total}</span></p>
        </div>
        <motion.button
          onClick={() => {
            onConfirm();
            window.open(whatsappUrl, '_blank');
          }}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Enviar Pedido a WhatsApp
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default ConfirmModal;