import React from 'react';
import { motion } from 'framer-motion';
import AITrigger from './AITrigger';

const PaieForm = ({ data, onChange, isDark, onAITrigger }) => {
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
        <h3 className={sectionTitleClass}>🏢 L'Employeur (Entreprise)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom de l'entreprise</label><input type="text" name="companyName" value={data.companyName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Mon Entreprise SARL" /></div>
          <div><label className={labelClass}>Adresse complète</label><input type="text" name="companyAddress" value={data.companyAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Abidjan, Plateau" /></div>
          <div><label className={labelClass}>N° CNPS Employeur (Optionnel)</label><input type="text" name="companyCNPS" value={data.companyCNPS || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 123456789" /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>👤 L'Employé</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom et Prénoms <AITrigger fieldName="Nom du salarié" onClick={onAITrigger} /></label><input type="text" name="employeeName" value={data.employeeName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Jean Kouassi" /></div>
          <div><label className={labelClass}>Fonction / Poste occupé <AITrigger fieldName="Poste" onClick={onAITrigger} /></label><input type="text" name="employeeJob" value={data.employeeJob || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Comptable" /></div>
          <div><label className={labelClass}>N° Matricule (Optionnel)</label><input type="text" name="employeeId" value={data.employeeId || ''} onChange={handleChange} className={inputClass} placeholder="Ex: MAT-001" /></div>
          <div><label className={labelClass}>Date d'embauche (Optionnel)</label><input type="date" name="hireDate" value={data.hireDate || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>💰 Rémunération</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Période (Mois/Année)</label><input type="text" name="periode" value={data.periode || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Janvier 2024" /></div>
          <div><label className={labelClass}>Salaire de Base (FCFA) <AITrigger fieldName="Salaire de base" onClick={onAITrigger} /></label><input type="number" name="salaireBase" value={data.salaireBase || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 250000" /></div>
          
          <div><label className={labelClass}>Prime de Transport (FCFA)</label><input type="number" name="primeTransport" value={data.primeTransport || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 30000" /></div>
          <div><label className={labelClass}>Prime de Logement (FCFA)</label><input type="number" name="primeLogement" value={data.primeLogement || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 0" /></div>
          
          <div><label className={labelClass}>Retenue CNPS (6.3% par défaut)</label>
            <select name="applyCNPS" value={data.applyCNPS || 'oui'} onChange={handleChange} className={inputClass}>
              <option value="oui">Oui (Appliquer)</option>
              <option value="non">Non (Ne pas appliquer)</option>
            </select>
          </div>
          <div><label className={labelClass}>Date de paiement</label><input type="date" name="dateEmission" value={data.dateEmission || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>✍️ Signature Employeur</h3>
        <div>
          <label className={labelClass}>Cachet et Signature (Optionnel, Image)</label>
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

export default PaieForm;
