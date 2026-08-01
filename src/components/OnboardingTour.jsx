import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  {
    title: "Bienvenue sur SWEETO-DOCS ! \U0001f389",
    content: "Découvrons ensemble comment utiliser la plateforme pour créer des CVs et lettres percutantes.",
    target: null
  },
  {
    title: "Tableau de Bord \U0001f3e0",
    content: "Voici l'Accueil. C'est ici que vous pouvez voir un aperçu de vos documents et statistiques.",
    target: "tour-home-btn"
  },
  {
    title: "Ma Bibliothèque \U0001f4da",
    content: "Vos CVs et lettres de motivation sauvegardés sont stockés ici. Accessibles à tout moment !",
    target: "tour-library-btn"
  },
  {
    title: "Modèles de CV \U0001f4c4",
    content: "Explorez notre collection de templates professionnels et commencez à créer votre CV.",
    target: "tour-cv-btn"
  },
  {
    title: "Lettres de Motivation \u2709\ufe0f",
    content: "Générez des lettres adaptées à vos besoins avec nos modèles prêts à l'emploi.",
    target: "tour-lettres-btn"
  },
  {
    title: "Prêt à créer ! \U0001f680",
    content: "Vous êtes maintenant prêt à créer des documents exceptionnels. Lancez-vous !",
    target: null
  }
];

const OnboardingTour = ({ isOpen, onClose, isDark }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    // Remove highlight from all elements first
    steps.forEach(step => {
      if (step.target) {
        const el = document.getElementById(step.target);
        if (el) el.classList.remove('tour-highlight', 'relative', 'z-[9999]', 'ring-4', 'ring-blue-500', 'animate-pulse');
      }
    });

    const step = steps[currentStep];
    if (step.target) {
      const el = document.getElementById(step.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('tour-highlight', 'relative', 'z-[9999]', 'ring-4', 'ring-blue-500', 'animate-pulse');
      }
    }

    return () => {
      // Cleanup on unmount or step change
      if (step.target) {
        const el = document.getElementById(step.target);
        if (el) el.classList.remove('tour-highlight', 'relative', 'z-[9999]', 'ring-4', 'ring-blue-500', 'animate-pulse');
      }
    };
  }, [currentStep, isOpen]);

  if (!isOpen) return null;

  const step = steps[currentStep];

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[9998] backdrop-blur-sm transition-opacity" />
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`pointer-events-auto w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border ${
              isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200'
            }`}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${isDark ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
                  Étape {currentStep + 1} sur {steps.length}
                </span>
                <button onClick={onClose} className={`text-sm font-medium ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}>
                  Passer
                </button>
              </div>
              
              <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {step.title}
              </h3>
              
              <p className={`text-base leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {step.content}
              </p>
            </div>
            
            <div className={`px-6 py-4 border-t flex justify-between items-center ${isDark ? 'border-[#2a3142] bg-[#151923]' : 'border-gray-100 bg-gray-50'}`}>
              <div className="flex gap-1.5">
                {steps.map((_, idx) => (
                  <div key={idx} className={`w-2 h-2 rounded-full transition-colors ${idx === currentStep ? 'bg-blue-600' : isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
                ))}
              </div>
              
              <div className="flex gap-2">
                {currentStep > 0 && (
                  <button
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition ${isDark ? 'hover:bg-[#2a3142] text-gray-300' : 'hover:bg-gray-200 text-gray-700'}`}
                  >
                    Précédent
                  </button>
                )}
                
                <button
                  onClick={() => {
                    if (currentStep < steps.length - 1) {
                      setCurrentStep(prev => prev + 1);
                    } else {
                      onClose();
                    }
                  }}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition shadow-md shadow-blue-500/20"
                >
                  {currentStep === steps.length - 1 ? 'Terminer' : 'Suivant'}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default OnboardingTour;
