import React from 'react';
import { motion } from 'framer-motion';
import { Listing } from '../data/listings';

interface ListingCardProps {
  listing: Listing;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <div className="relative">
        <img 
          src={listing.image} 
          alt={listing.title} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3 bg-red-600 text-white text-sm font-medium px-2 py-1 rounded-md">
          {listing.category}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <div className="text-white font-bold text-xl truncate">{listing.price} €</div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 truncate">{listing.title}</h3>
        <div className="flex items-center text-gray-600 mb-3">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
          </svg>
          <span className="text-sm">{listing.location}</span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src={listing.seller.avatar} 
              alt={listing.seller.name} 
              className="w-6 h-6 rounded-full mr-2"
            />
            <span className="text-sm text-gray-700">{listing.seller.name}</span>
          </div>
          <span className="text-xs text-gray-500">{listing.date}</span>
        </div>
      </div>
      <div className="px-4 pb-4">
        <motion.button 
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-colors duration-300"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Voir l'annonce
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ListingCard;
