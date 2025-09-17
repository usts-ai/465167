import React from 'react';
import { motion } from 'framer-motion';
import { listings } from '../data/listings';
import ListingCard from './ListingCard';

const PopularListingsSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Annonces populaires</h2>
            <p className="text-gray-600 max-w-2xl">
              Découvrez les objets qui suscitent le plus d'intérêt en ce moment
            </p>
          </div>
          <motion.a 
            href="#" 
            className="text-red-600 font-medium hover:text-red-700 flex items-center mt-4 md:mt-0"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            Voir toutes les annonces
            <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {listings.slice(0, 8).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="bg-white border border-red-600 text-red-600 hover:bg-red-50 font-bold py-3 px-8 rounded-full transition-colors duration-300 text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Charger plus d'annonces
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularListingsSection;
