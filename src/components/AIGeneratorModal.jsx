import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

const AIGeneratorModal = ({ isOpen, onClose, onGenerate, isDark, docType = 'cv' }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const getModalInfo = () => {
    switch (docType) {
      case 'cv': return { title: 'Générateur de CV IA', placeholder: "Ex: Je suis un développeur web de 25 ans avec 3 ans d'expérience..." };
      case 'lettre': return { title: 'Générateur de Lettre IA', placeholder: "Ex: Écris une lettre de motivation pour un poste de développeur chez Google..." };
      case 'facture': return { title: 'Générateur de Facture IA', placeholder: "Ex: Facture pour création de site web à Jean Dupont, 500€ pour le design, 1000€ pour le dev..." };
      case 'attestation': return { title: 'Générateur d\'Attestation IA', placeholder: "Ex: Attestation d'emploi pour Marie Curie, ingénieure depuis le 01/01/2020..." };
      case 'resiliation': return { title: 'Générateur de Résiliation IA', placeholder: "Ex: Lettre de résiliation pour mon abonnement internet Orange (contrat n° 12345)..." };
      case 'quittance': return { title: 'Générateur de Quittance IA', placeholder: "Ex: Quittance de loyer de 500€ pour le mois de Mai 2024 pour le locataire Paul..." };
      case 'paie': return { title: 'Générateur de Fiche de Paie IA', placeholder: "Ex: Fiche de paie pour le mois de Mars, salaire de base 2000€, prime 200€..." };
      case 'bail': return { title: 'Générateur de Contrat de Bail IA', placeholder: "Ex: Bail pour un appartement T2 à Paris, loyer 1000€, locataire Alice..." };
      case 'travail': return { title: 'Générateur de Contrat de Travail IA', placeholder: "Ex: CDI pour un développeur front-end, salaire 40k€, débutant le 1er Septembre..." };
      case 'statuts': return { title: 'Générateur de Statuts IA', placeholder: "Ex: Statuts pour une SARL au capital de 5000€, fondateur Bob..." };
      default: return { title: 'Générateur IA', placeholder: "Décrivez ce que vous souhaitez générer..." };
    }
  };

  const { title, placeholder } = getModalInfo();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const { data, error: functionError } = await supabase.functions.invoke('generate-doc', {
        body: { prompt, docType }
      });

      if (functionError) throw functionError;
      
      onGenerate(data);
      onClose();
      setPrompt('');
    } catch (err) {
      console.error('Error generating document:', err);
      setError(err.message || 'Une erreur est survenue lors de la génération.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className={`relative w-full max-w-lg rounded-2xl shadow-2xl p-6 ${isDark ? 'bg-[#151923] border border-[#2a3142]' : 'bg-white border border-gray-100'}`}
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          
          <div className="mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              ✨
            </div>
            <div>
              <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Décrivez votre document, on s'occupe du reste.</p>
            </div>
          </div>

          <div className="space-y-4">
            <textarea
              className={`w-full h-32 p-4 rounded-xl border focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-colors ${
                isDark 
                  ? 'bg-[#0b0e14] border-[#2a3142] text-white placeholder-gray-500' 
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
              }`}
              placeholder={placeholder}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={loading}
            />

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Génération en cours...
                </>
              ) : (
                <>✨ Générer mon document</>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AIGeneratorModal;
