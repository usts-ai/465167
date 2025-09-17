import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/listings';

const CategorySection: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Parcourir par catégories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trouvez exactement ce que vous cherchez parmi nos milliers d'annonces classées par catégories
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div 
              key={category.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-4 text-center cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, backgroundColor: "#FEF2F2" }}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="font-medium text-gray-800">{category.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{category.count} annonces</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
