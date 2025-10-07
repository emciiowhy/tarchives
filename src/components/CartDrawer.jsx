import React from "react";
import { X, ShoppingCart } from "lucide-react";

export default function CartDrawer({ cartItems, isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Cart Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 sm:w-96 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-2xl border-l border-gray-200 dark:border-gray-800 transform transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-300 dark:border-gray-700">
          <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-800 dark:text-white">
            <ShoppingCart className="w-5 h-5" />
            Your Cart
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="p-5 space-y-4 overflow-y-auto h-[calc(100%-160px)]">
          {cartItems.length === 0 ? (
            <p className="text-gray-500 text-center">Your cart is empty.</p>
          ) : (
            cartItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-100/70 dark:bg-gray-800/60 hover:bg-gray-200/80 dark:hover:bg-gray-700/70 transition"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 dark:text-gray-200 truncate">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    ₱{item.price}
                  </p>
                </div>
                <button
                  onClick={() => item.removeItem(i)}
                  className="text-xs text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 w-full p-5 border-t border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
          <button
            className="w-full py-3 text-center text-white font-semibold bg-gradient-to-r from-gray-900 to-gray-700 rounded-xl shadow-md hover:from-gray-800 hover:to-gray-600 transition"
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
