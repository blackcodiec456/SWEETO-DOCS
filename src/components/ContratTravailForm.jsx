import React from 'react';
import { motion } from 'framer-motion';
import AITrigger from './AITrigger';

const ContratTravailForm = ({ data, onChange, isDark, onAITrigger }) => {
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
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>L'Employeur</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Raison Sociale / Entreprise</label><input type="text" name="companyName" value={data.companyName || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Représentant Légal</label><input type="text" name="employerName" value={data.employerName || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Le Salarié</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom Complet</label><input type="text" name="employeeName" value={data.employeeName || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Numéro de CNI / Passeport</label><input type="text" name="employeeId" value={data.employeeId || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Modalités du Contrat</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Type de Contrat</label>
             <select name="contractType" value={data.contractType || 'CDD'} onChange={handleChange} className={inputClass}>
                <option value="CDD">CDD (Durée Déterminée)</option>
                <option value="CDI">CDI (Durée Indéterminée)</option>
             </select>
          </div>
          <div><label className={labelClass}>Poste occupé <AITrigger fieldName="Contenu du document" onClick={onAITrigger} /></label><input type="text" name="jobTitle" value={data.jobTitle || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Salaire Net Mensuel (FCFA)</label><input type="number" name="salary" value={data.salary || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Date de début</label><input type="date" name="startDate" value={data.startDate || ''} onChange={handleChange} className={inputClass} /></div>
          {data.contractType === 'CDD' && (
            <div><label className={labelClass}>Durée (Mois)</label><input type="number" name="duration" value={data.duration || ''} onChange={handleChange} className={inputClass} /></div>
          )}
          <div><label className={labelClass}>Lieu de travail <AITrigger fieldName="Clause spécifique" onClick={onAITrigger} /></label><input type="text" name="location" value={data.location || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
    </motion.div>
  );
};
export default ContratTravailForm;
