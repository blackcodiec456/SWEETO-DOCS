import React from 'react';
import { motion } from 'framer-motion';
import AITrigger from './AITrigger';

const QuittanceForm = ({ data, onChange, isDark, onAITrigger }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, signatureImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const inputClass = `w-full p-2.5 rounded-lg border focus:ring-2 focus:ring-blue-500 transition-colors ${
    isDark ? 'bg-[#151923] border-[#2a3142] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'
  }`;
  const labelClass = `block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`;
  const sectionClass = `p-4 rounded-xl mb-4 ${isDark ? 'bg-[#1a1f2e] border border-[#2a3142]' : 'bg-white border border-gray-100 shadow-sm'}`;
  const sectionTitleClass = `text-md font-bold mb-3 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>🏠 Le Bailleur / Propriétaire</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom du Bailleur</label><input type="text" name="bailleurName" value={data.bailleurName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: M. Koffi" /></div>
          <div><label className={labelClass}>Adresse du Bailleur</label><input type="text" name="bailleurAddress" value={data.bailleurAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Cocody Angré" /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>👤 Le Locataire</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom du Locataire <AITrigger fieldName="Nom du locataire" onClick={onAITrigger} /></label><input type="text" name="locataireName" value={data.locataireName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: M. Jean" /></div>
          <div><label className={labelClass}>Adresse du bien loué</label><input type="text" name="locataireAddress" value={data.locataireAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Yopougon Toits Rouges" /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>💰 Détails du Paiement</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Période (Mois/Année) <AITrigger fieldName="Mois concerné" onClick={onAITrigger} /></label><input type="text" name="periode" value={data.periode || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Janvier 2024" /></div>
          <div><label className={labelClass}>Montant du loyer (FCFA) <AITrigger fieldName="Montant du loyer" onClick={onAITrigger} /></label><input type="number" name="montant" value={data.montant || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 150000" /></div>
          <div className="md:col-span-2"><label className={labelClass}>Montant en lettres</label><input type="text" name="montantLettres" value={data.montantLettres || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Cent Cinquante Mille" /></div>
          <div><label className={labelClass}>Date de délivrance</label><input type="date" name="dateEmission" value={data.dateEmission || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>✍️ Signature</h3>
        <div>
          <label className={labelClass}>Signature du Bailleur (Optionnel, Image)</label>
          <input type="file" accept="image/png, image/jpeg" onChange={handleImageUpload} className={`w-full p-2.5 rounded-lg border file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold transition-colors ${isDark ? 'file:bg-blue-900/30 file:text-blue-400 text-gray-300 border-[#2a3142] hover:file:bg-blue-900/50' : 'file:bg-blue-50 file:text-blue-700 text-gray-700 border-gray-200 hover:file:bg-blue-100'}`} />
          {data.signatureImage && (
            <div className="mt-4 p-4 border rounded-lg bg-gray-50/50 dark:bg-black/20 flex flex-col items-center">
              <img src={data.signatureImage} alt="Signature Preview" className="max-h-20 object-contain" />
              <button onClick={() => onChange({ ...data, signatureImage: null })} className="mt-2 text-xs text-red-500 hover:underline">Supprimer</button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default QuittanceForm;
