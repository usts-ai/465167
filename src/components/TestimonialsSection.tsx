import React from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      text: "J'ai vendu mon ancien iPhone en moins de 3 jours. Le processus était incroyablement simple et l'acheteur était très satisfait.",
      author: "Mathilde R.",
      role: "Vendeuse sur Troc&Co",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      text: "Cette plateforme m'a permis de trouver des pièces de collection à des prix défiant toute concurrence. Service client au top !",
      author: "Thomas B.",
      role: "Acheteur régulier",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      text: "J'économise énormément en achetant des articles d'occasion de qualité. La messagerie intégrée facilite les échanges avec les vendeurs.",
      author: "Emma L.",
      role: "Utilisatrice depuis 2 ans",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Ils nous font confiance</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les expériences des membres de notre communauté qui ont trouvé satisfaction sur notre plateforme
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            >
              <svg className="h-10 w-10 text-red-500 mb-6" fill="currentColor" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 8c-3.3 0-6 2.7-6 6v10h6v-6h-2c0-2.2 1.8-4 4-4v-6zm12 0c-3.3 0-6 2.7-6 6v10h6v-6h-2c0-2.2 1.8-4 4-4v-6z"/>
              </svg>

              <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author} 
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.author}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
