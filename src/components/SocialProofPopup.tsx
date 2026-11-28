"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const names = ['Sarah', 'Ahmed', 'Elena', 'John', 'Maria', 'David', 'Chloe', 'Omar'];
const locations = ['New York', 'Dubai', 'London', 'Berlin', 'Paris', 'Tokyo', 'Sydney', 'Toronto'];

export default function SocialProofPopup() {
  const [notification, setNotification] = useState<{ name: string; location: string; product: string } | null>(null);

  useEffect(() => {
    const triggerNotification = () => {
      const randomProduct = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];

      setNotification({
        name: randomName,
        location: randomLocation,
        product: randomProduct.title,
      });

      setTimeout(() => setNotification(null), 5000);
    };

    const interval = setInterval(triggerNotification, 45000 + Math.random() * 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="fixed bottom-6 left-6 z-[60] bg-[#090d16] border border-slate-700 p-4 rounded-xl shadow-2xl flex items-center gap-4 max-w-sm"
        >
          <div className="bg-gradient-to-tr from-emerald-500 to-cyan-500 p-2 rounded-lg">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-white font-medium">
              {notification.name} from {notification.location}
            </p>
            <p className="text-xs text-slate-400">
              just grabbed {notification.product}!
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
