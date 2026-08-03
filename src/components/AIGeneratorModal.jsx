import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

const AIGeneratorModal = ({ isOpen, onClose, onGenerate, isDark, docType = 'cv' }) => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const getModalInfo = () => {
    switch (docType) {
      case 'cv': return { title: 'Générateur de CV IA', subtitle: 'On s\'occupe de la mise en forme.' };
      case 'lettre': return { title: 'Générateur de Lettre IA', subtitle: 'Une lettre professionnelle en 2 clics.' };
      case 'facture': return { title: 'Générateur de Facture IA', subtitle: 'Générez votre facture instantanément.' };
      case 'attestation': return { title: 'Générateur d\'Attestation IA', subtitle: 'Remplissez l\'essentiel.' };
      case 'resiliation': return { title: 'Générateur de Résiliation IA', subtitle: 'Résolvez vos contrats rapidement.' };
      case 'quittance': return { title: 'Générateur de Quittance IA', subtitle: 'Créez votre quittance de loyer.' };
      case 'paie': return { title: 'Générateur de Fiche de Paie IA', subtitle: 'Générez facilement votre fiche de paie.' };
      case 'bail': return { title: 'Générateur de Contrat de Bail IA', subtitle: 'Préparez votre contrat de location.' };
      case 'travail': return { title: 'Générateur de Contrat de Travail IA', subtitle: 'Rédigez un contrat en quelques secondes.' };
      case 'statuts': return { title: 'Générateur de Statuts IA', subtitle: 'Les bases de votre entreprise.' };
      default: return { title: 'Générateur IA', subtitle: "Décrivez ce que vous souhaitez générer..." };
    }
  };

  const getFormSchema = () => {
    switch (docType) {
      case 'cv':
        return [
          { id: 'role', label: 'Votre Métier', placeholder: 'ex: Développeur Web Fullstack', type: 'text' },
          { id: 'experience', label: 'Expériences (en bref)', placeholder: 'ex: 3 ans chez Google, 1 an chez Amazon...', type: 'textarea' },
          { id: 'education', label: 'Diplômes', placeholder: 'ex: Master en Informatique à l\'EPFL', type: 'text' },
        ];
      case 'lettre':
        return [
          { id: 'subject', label: 'Sujet de la lettre', placeholder: 'ex: Candidature pour un poste de développeur', type: 'text' },
          { id: 'points', label: 'Points clés à mentionner', placeholder: 'ex: Passionné par React, 5 ans d\'expérience...', type: 'textarea' },
        ];
      case 'facture':
        return [
          { id: 'client', label: 'Nom du client', placeholder: 'ex: Jean Dupont', type: 'text' },
          { id: 'services', label: 'Services facturés', placeholder: 'ex: Création de site vitrine', type: 'text' },
          { id: 'amount', label: 'Montant total', placeholder: 'ex: 1500€', type: 'text' },
        ];
      case 'attestation':
        return [
          { id: 'employee', label: 'Nom de l\'employé', placeholder: 'ex: Marie Curie', type: 'text' },
          { id: 'role', label: 'Poste occupé', placeholder: 'ex: Ingénieure de recherche', type: 'text' },
          { id: 'duration', label: 'Date de début', placeholder: 'ex: Depuis le 01/01/2020', type: 'text' },
        ];
      case 'resiliation':
        return [
          { id: 'service', label: 'Service à résilier', placeholder: 'ex: Abonnement internet Orange', type: 'text' },
          { id: 'contractNum', label: 'Numéro de contrat', placeholder: 'ex: 123456789', type: 'text' },
        ];
      case 'quittance':
        return [
          { id: 'tenant', label: 'Nom du locataire', placeholder: 'ex: Paul Dupont', type: 'text' },
          { id: 'amount', label: 'Montant du loyer', placeholder: 'ex: 500€', type: 'text' },
          { id: 'month', label: 'Mois concerné', placeholder: 'ex: Mai 2024', type: 'text' },
        ];
      case 'paie':
        return [
          { id: 'employee', label: 'Nom du salarié', placeholder: 'ex: Alice Martin', type: 'text' },
          { id: 'role', label: 'Poste', placeholder: 'ex: Designer UI/UX', type: 'text' },
          { id: 'baseSalary', label: 'Salaire de base', placeholder: 'ex: 2500€ brut', type: 'text' },
        ];
      case 'bail':
        return [
          { id: 'tenant', label: 'Nom du locataire', placeholder: 'ex: Bob l\'Éponge', type: 'text' },
          { id: 'property', label: 'Type de bien', placeholder: 'ex: Appartement T2 à Paris', type: 'text' },
          { id: 'rent', label: 'Loyer mensuel', placeholder: 'ex: 1000€', type: 'text' },
        ];
      case 'travail':
        return [
          { id: 'employee', label: 'Nom de l\'employé', placeholder: 'ex: John Doe', type: 'text' },
          { id: 'contractType', label: 'Type de contrat', placeholder: 'ex: CDI', type: 'text' },
          { id: 'role', label: 'Poste et salaire', placeholder: 'ex: Développeur Front-end, 40k€/an', type: 'text' },
        ];
      case 'statuts':
        return [
          { id: 'company', label: 'Nom de l\'entreprise', placeholder: 'ex: Tech Solutions SARL', type: 'text' },
          { id: 'capital', label: 'Capital social', placeholder: 'ex: 5000€', type: 'text' },
          { id: 'activity', label: 'Activité principale', placeholder: 'ex: Développement de logiciels', type: 'text' },
        ];
      default:
        return [
          { id: 'description', label: 'Description', placeholder: 'Décrivez ce que vous souhaitez générer...', type: 'textarea' }
        ];
    }
  };

  const { title, subtitle } = getModalInfo();
  const schema = getFormSchema();

  const handleInputChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleGenerate = async () => {
    // Check if at least one field is filled
    const hasData = Object.values(formData).some(val => val && val.trim().length > 0);
    if (!hasData) return;
    
    setLoading(true);
    setError(null);
    
    // Combine fields into a single structured prompt
    const constructedPrompt = schema
      .map(field => `${field.label}: ${formData[field.id] || 'Non précisé'}`)
      .join('\n');
    
    try {
      const { data, error: functionError } = await supabase.functions.invoke('generate-doc', {
        body: { prompt: constructedPrompt, docType }
      });

      if (functionError) throw functionError;
      
      onGenerate(data);
      onClose();
      setFormData({});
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
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          
          <div className="mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              ✨
            </div>
            <div>
              <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{subtitle}</p>
            </div>
          </div>

          <div className="space-y-4">
            {schema.map(field => (
              <div key={field.id} className="flex flex-col">
                <label className={`text-sm font-semibold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {field.label}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    className={`w-full h-24 p-3 rounded-xl border focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-colors ${
                      isDark 
                        ? 'bg-[#0b0e14] border-[#2a3142] text-white placeholder-gray-600' 
                        : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder={field.placeholder}
                    value={formData[field.id] || ''}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                    disabled={loading}
                  />
                ) : (
                  <input
                    type="text"
                    className={`w-full p-3 rounded-xl border focus:ring-2 focus:ring-indigo-500 outline-none transition-colors ${
                      isDark 
                        ? 'bg-[#0b0e14] border-[#2a3142] text-white placeholder-gray-600' 
                        : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                    }`}
                    placeholder={field.placeholder}
                    value={formData[field.id] || ''}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                    disabled={loading}
                  />
                )}
              </div>
            ))}

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading || !Object.values(formData).some(val => val && val.trim().length > 0)}
              className="w-full py-3 mt-2 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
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
