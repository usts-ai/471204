import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MatchingCard from '../components/MatchingCard';

const HomePage: React.FC = () => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const mockProfiles = [
    {
      name: 'Sophie',
      age: 24,
      bio: 'Étudiante en marketing, recherche un logement proche de l\'université',
      interests: ['Cinéma', 'Voyage', 'Cuisine', 'Yoga'],
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop',
    },
    {
      name: 'Lucas',
      age: 26,
      bio: 'Développeur web, passionné de tech et de sport',
      interests: ['Tech', 'Sport', 'Gaming', 'Musique'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    },
    {
      name: 'Emma',
      age: 23,
      bio: 'Designer graphique, aime l\'art et les sorties culturelles',
      interests: ['Art', 'Design', 'Photographie', 'Mode'],
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop',
    },
  ];

  const features = [
    {
      icon: '🔍',
      title: 'Matching intelligent',
      description: 'Algorithme avancé pour trouver votre colocataire idéal selon vos critères et préférences.',
    },
    {
      icon: '🔒',
      title: 'Sécurité garantie',
      description: 'Vérification des profils et documents pour une colocation en toute sérénité.',
    },
    {
      icon: '💬',
      title: 'Messagerie intégrée',
      description: 'Chat sécurisé directement sur la plateforme pour échanger avec vos matches.',
    },
    {
      icon: '📍',
      title: 'Géolocalisation',
      description: 'Recherchez des logements et colocataires près de chez vous ou de votre lieu de travail.',
    },
    {
      icon: '✅',
      title: 'Profils vérifiés',
      description: 'Tous les utilisateurs sont vérifiés pour garantir la sécurité de la communauté.',
    },
    {
      icon: '📱',
      title: 'Application mobile',
      description: 'Accédez à CoHousy où que vous soyez avec notre application mobile responsive.',
    },
  ];

  const pricingPlans = [
    {
      name: 'Gratuit',
      price: '0€',
      period: '/mois',
      features: [
        '5 matches par jour',
        'Messagerie limitée',
        'Recherche de base',
        'Profil standard',
      ],
      popular: false,
    },
    {
      name: 'Premium',
      price: '9.99€',
      period: '/mois',
      features: [
        'Matches illimités',
        'Messagerie illimitée',
        'Recherche avancée',
        'Profil vérifié',
        'Priorité support',
      ],
      popular: true,
    },
    {
      name: 'Propriétaire',
      price: '19.99€',
      period: '/mois',
      features: [
        'Tout Premium',
        'Gestion annonces',
        'Statistiques détaillées',
        'Support prioritaire',
        'Badge vérifié',
      ],
      popular: false,
    },
  ];

  const handleSwipe = (direction: 'left' | 'right') => {
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev + 1) % mockProfiles.length);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-white">
      <section
        id="accueil"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#00BFFF] via-[#40E0D0] to-[#87CEEB]"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&h=1080&fit=crop')] opacity-20 mix-blend-overlay" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Trouvez votre
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                colocataire idéal
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl sm:text-2xl text-white/90 mb-8"
            >
              La plateforme de matching sécurisé pour la colocation en Belgique
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#00BFFF] rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow"
              >
                Commencer gratuitement
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/20 backdrop-blur-md text-white rounded-full font-bold text-lg border-2 border-white hover:bg-white/30 transition-colors"
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white text-4xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </section>

      <section
        id="fonctionnalites"
        className="py-20 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une plateforme simple, sécurisée et efficace pour trouver votre colocataire parfait
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="matching"
        className="py-20 bg-gradient-to-br from-[#00BFFF] to-[#40E0D0]"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Essayez le matching
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Glissez à droite pour liker, à gauche pour passer. C'est aussi simple que ça !
            </p>
          </motion.div>

          <div className="max-w-sm mx-auto relative h-[500px] sm:h-[600px]">
            <AnimatePresence>
              {mockProfiles.map((profile, index) => {
                const isActive = index === currentCardIndex;
                const nextIndex = (currentCardIndex + 1) % mockProfiles.length;
                const isNext = index === nextIndex;

                if (!isActive && !isNext) return null;

                return (
                  <motion.div
                    key={`${profile.name}-${index}-${currentCardIndex}`}
                    initial={
                      isNext
                        ? { scale: 0.9, opacity: 0.5, y: 20, zIndex: 5 }
                        : { scale: 1, opacity: 1, y: 0, zIndex: 10, x: 0 }
                    }
                    animate={
                      isActive
                        ? { scale: 1, opacity: 1, y: 0, zIndex: 10, x: 0 }
                        : { scale: 0.9, opacity: 0.5, y: 20, zIndex: 5 }
                    }
                    exit={{ opacity: 0, scale: 0.8, x: 300, rotate: 25 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 w-full"
                  >
                    {isActive && (
                      <MatchingCard
                        {...profile}
                        onSwipe={handleSwipe}
                      />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4 z-20">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleSwipe('left')}
                className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-red-500 text-xl sm:text-2xl"
                aria-label="Passer"
              >
                ✕
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleSwipe('right')}
                className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-green-500 text-xl sm:text-2xl"
                aria-label="Liker"
              >
                ♥
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="tarifs"
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Choisissez votre formule
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des tarifs transparents adaptés à vos besoins
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular
                    ? 'border-4 border-[#00BFFF] scale-105'
                    : 'border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#00BFFF] to-[#40E0D0] text-white px-4 py-1 rounded-full text-sm font-bold">
                    Populaire
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-full font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#00BFFF] to-[#40E0D0] text-white'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Choisir ce plan
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Prêt à trouver votre colocataire idéal ?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Rejoignez des milliers d'étudiants et jeunes travailleurs qui ont déjà trouvé leur match parfait
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#00BFFF] to-[#40E0D0] text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow"
            >
              Créer mon compte gratuitement
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
