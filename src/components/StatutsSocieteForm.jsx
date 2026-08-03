import React from 'react';
import { motion } from 'framer-motion';
import AITrigger from './AITrigger';

const StatutsSocieteForm = ({ data, onChange, isDark, onAITrigger }) => {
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
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Caractéristiques de la Société</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Forme Juridique</label>
             <select name="legalForm" value={data.legalForm || 'SARL'} onChange={handleChange} className={inputClass}>
                <option value="SARL">SARL (Société à Responsabilité Limitée)</option>
                <option value="SUARL">SUARL (Société Unipersonnelle)</option>
                <option value="SAS">SAS (Société par Actions Simplifiée)</option>
             </select>
          </div>
          <div><label className={labelClass}>Dénomination Sociale (Nom)</label><input type="text" name="companyName" value={data.companyName || ''} onChange={handleChange} className={inputClass} /></div>
          <div className="md:col-span-2"><label className={labelClass}>Objet Social (Ex: Prestation de services, Vente de matériel...) <AITrigger fieldName="Contenu du document" onClick={onAITrigger} /></label><textarea name="objet" value={data.objet || ''} onChange={handleChange} className={`${inputClass} min-h-[80px]`} /></div>
          <div className="md:col-span-2"><label className={labelClass}>Siège Social (Adresse)</label><input type="text" name="address" value={data.address || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Capital Social et Dirigeant</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Capital Social (FCFA) <AITrigger fieldName="Clause spécifique" onClick={onAITrigger} /></label><input type="number" name="capital" value={data.capital || 1000000} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Nombre de parts</label><input type="number" name="parts" value={data.parts || 100} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Nom du Gérant / Président</label><input type="text" name="gerant" value={data.gerant || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Ville de signature</label><input type="text" name="city" value={data.city || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
    </motion.div>
  );
};
export default StatutsSocieteForm;
