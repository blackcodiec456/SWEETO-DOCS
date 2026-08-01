import os

bail_code = """import React from 'react';
import { motion } from 'framer-motion';

const ContratBailForm = ({ data, onChange, isDark }) => {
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
          <div><label className={labelClass}>Situation Géographique (Commune, Quartier)</label><input type="text" name="locationAddress" value={data.locationAddress || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Description (ex: Appartement 3 pièces)</label><input type="text" name="description" value={data.description || ''} onChange={handleChange} className={inputClass} /></div>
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
"""

travail_code = """import React from 'react';
import { motion } from 'framer-motion';

const ContratTravailForm = ({ data, onChange, isDark }) => {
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
          <div><label className={labelClass}>Poste occupé</label><input type="text" name="jobTitle" value={data.jobTitle || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Salaire Net Mensuel (FCFA)</label><input type="number" name="salary" value={data.salary || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Date de début</label><input type="date" name="startDate" value={data.startDate || ''} onChange={handleChange} className={inputClass} /></div>
          {data.contractType === 'CDD' && (
            <div><label className={labelClass}>Durée (Mois)</label><input type="number" name="duration" value={data.duration || ''} onChange={handleChange} className={inputClass} /></div>
          )}
          <div><label className={labelClass}>Lieu de travail</label><input type="text" name="location" value={data.location || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
    </motion.div>
  );
};
export default ContratTravailForm;
"""

statuts_code = """import React from 'react';
import { motion } from 'framer-motion';

const StatutsSocieteForm = ({ data, onChange, isDark }) => {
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
          <div className="md:col-span-2"><label className={labelClass}>Objet Social (Ex: Prestation de services, Vente de matériel...)</label><textarea name="objet" value={data.objet || ''} onChange={handleChange} className={`${inputClass} min-h-[80px]`} /></div>
          <div className="md:col-span-2"><label className={labelClass}>Siège Social (Adresse)</label><input type="text" name="address" value={data.address || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
      <div className={sectionClass}>
        <h3 className={`text-md font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Capital Social et Dirigeant</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Capital Social (FCFA)</label><input type="number" name="capital" value={data.capital || 1000000} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Nombre de parts</label><input type="number" name="parts" value={data.parts || 100} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Nom du Gérant / Président</label><input type="text" name="gerant" value={data.gerant || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Ville de signature</label><input type="text" name="city" value={data.city || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>
    </motion.div>
  );
};
export default StatutsSocieteForm;
"""

with open('src/components/ContratBailForm.jsx', 'w', encoding='utf-8') as f:
    f.write(bail_code)

with open('src/components/ContratTravailForm.jsx', 'w', encoding='utf-8') as f:
    f.write(travail_code)

with open('src/components/StatutsSocieteForm.jsx', 'w', encoding='utf-8') as f:
    f.write(statuts_code)
