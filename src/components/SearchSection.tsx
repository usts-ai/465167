import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SearchSection: React.FC = () => {
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const categories = [
    "Toutes les catégories",
    "Électronique",
    "Mode",
    "Maison & Jardin",
    "Sports & Loisirs",
    "Auto-Moto",
    "Instruments de musique",
    "Électroménager",
    "Livres, Films & Musique"
  ];

  const priceRanges = [
    "Tous les prix",
    "Moins de 50€",
    "50€ - 100€",
    "100€ - 200€",
    "200€ - 500€",
    "Plus de 500€"
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Simuler une recherche - normalement un appel API serait fait ici
    console.log('Recherche effectuée');
  };

  return (
    <motion.section 
      className="py-8 bg-gradient-to-r from-red-500 to-red-700 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center">
          <motion.h2 
            className="text-2xl md:text-3xl font-bold mb-6 text-center"
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Trouvez ce que vous cherchez
          </motion.h2>
          
          <motion.form 
            onSubmit={handleSearch}
            className="w-full max-w-4xl bg-white p-4 md:p-6 rounded-xl shadow-lg"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Que recherchez-vous ?" 
                    className="w-full p-4 border border-gray-300 rounded-lg pl-12 text-gray-800 focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:outline-none"
                  />
                  <svg className="w-6 h-6 text-gray-500 absolute left-3 top-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>

              <div className="md:w-1/5">
                <select 
                  className="w-full p-4 border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:outline-none appearance-none bg-white"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((cat, index) => (
                    <option key={index} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:w-1/5">
                <select 
                  className="w-full p-4 border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:outline-none appearance-none bg-white"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  {priceRanges.map((range, index) => (
                    <option key={index} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <motion.button 
                type="submit" 
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Rechercher
              </motion.button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-gray-600">
              <span className="text-sm font-medium">Recherches populaires:</span>
              {["iPhone", "Vélo", "Canapé", "PlayStation 5", "Nintendo Switch"].map((tag, index) => (
                <motion.span 
                  key={index} 
                  className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full cursor-pointer transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.form>
        </div>
      </div>
    </motion.section>
  );
};

export default SearchSection;
