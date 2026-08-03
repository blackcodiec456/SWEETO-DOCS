import React from 'react';
import { motion } from 'framer-motion';
import AITrigger from './AITrigger';

const ContratBailForm = ({ data, onChange, isDark, onAITrigger }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const inputClass = `w-full p-2.5 rounded-lg border focus:ring-2 focus:ring-blue-500 transition-colors ${
    isDark ? 'bg-[#151923] border-[#2a3142] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'
  }`;
  const labelClass = `block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`;
  const sectionClass = `p-4 rounded-xl mb-4 ${isDark ? 'bg-[#1a1f2e] border border-[#2a3142]' : 'bg-white border border-gray-100 shadow-sm'}`;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Le Bailleur (Propriétaire)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom Complet</label><input type="text" name="bailleurName" value={data.bailleurName || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Numéro de CNI / Passeport</label><input type="text" name="bailleurId" value={data.bailleurId || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Le Preneur (Locataire)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom Complet</label><input type="text" name="preneurName" value={data.preneurName || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Numéro de CNI / Passeport</label><input type="text" name="preneurId" value={data.preneurId || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Le Logement</h3>
        <div className="space-y-4">
          <div><label className={labelClass}>Situation Géographique (Commune, Quartier) <AITrigger fieldName="Contenu du document" onClick={onAITrigger} /></label><input type="text" name="locationAddress" value={data.locationAddress || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Description (ex: Appartement 3 pièces) <AITrigger fieldName="Clause spécifique" onClick={onAITrigger} /></label><input type="text" name="description" value={data.description || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Loyer et Cautions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Loyer Mensuel (FCFA)</label><input type="number" name="loyer" value={data.loyer || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Mois de Caution (Ex: 2)</label><input type="number" name="cautionMois" value={data.cautionMois || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Mois d'Avance (Ex: 2)</label><input type="number" name="avanceMois" value={data.avanceMois || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Fait à (Lieu)</label><input type="text" name="city" value={data.city || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Date de signature</label><input type="date" name="date" value={data.date || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
    </motion.div>
  );
};
export default ContratBailForm;
