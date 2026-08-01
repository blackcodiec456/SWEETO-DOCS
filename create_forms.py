import os

os.makedirs('src/components', exist_ok=True)

attestation_code = """import React from 'react';
import { motion } from 'framer-motion';

const AttestationForm = ({ data, onChange, isDark }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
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
        <h3 className={sectionTitleClass}>👤 Vos Informations (Le Déclarant)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom & Prénoms</label><input type="text" name="senderName" value={data.senderName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Jean Kouassi" /></div>
          <div><label className={labelClass}>Adresse / Domicile</label><input type="text" name="senderAddress" value={data.senderAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Abidjan, Cocody Riviera 2" /></div>
          <div><label className={labelClass}>Contact / Email</label><input type="text" name="senderContact" value={data.senderContact || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 01 02 03 04 05" /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>🏢 Destinataire (Optionnel)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom de l'autorité ou entreprise</label><input type="text" name="recipientName" value={data.recipientName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: À l'attention du Directeur" /></div>
          <div><label className={labelClass}>Lieu de rédaction</label><input type="text" name="location" value={data.location || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Fait à Abidjan" /></div>
          <div><label className={labelClass}>Date</label><input type="date" name="date" value={data.date || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>📄 Contenu de l'Attestation</h3>
        <div className="space-y-4">
          <div><label className={labelClass}>Objet</label><input type="text" name="subject" value={data.subject || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Attestation d'Hébergement" /></div>
          <div><label className={labelClass}>Texte de la déclaration (Je soussigné...)</label><textarea name="content" value={data.content || ''} onChange={handleChange} className={`${inputClass} min-h-[150px] resize-y`} placeholder="Ex: Je soussigné M. Jean Kouassi, certifie sur l'honneur héberger à mon domicile..." /></div>
          <div><label className={labelClass}>Signature (Nom)</label><input type="text" name="signature" value={data.signature || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Jean Kouassi" /></div>
        </div>
      </div>
    </motion.div>
  );
};

export default AttestationForm;
"""

resiliation_code = """import React from 'react';
import { motion } from 'framer-motion';

const ResiliationForm = ({ data, onChange, isDark }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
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
        <h3 className={sectionTitleClass}>👤 Vos Informations (Abonné)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom & Prénoms</label><input type="text" name="senderName" value={data.senderName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Koffi Marc" /></div>
          <div><label className={labelClass}>Adresse complète</label><input type="text" name="senderAddress" value={data.senderAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Yopougon, Toits Rouges" /></div>
          <div><label className={labelClass}>Numéro de Contrat / Abonnement</label><input type="text" name="contractNumber" value={data.contractNumber || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Contrat N° 12345678" /></div>
          <div><label className={labelClass}>Contact</label><input type="text" name="senderContact" value={data.senderContact || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 07 08 09 10 11" /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>🏢 Le Prestataire (L'entreprise)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom de l'entreprise</label><input type="text" name="recipientName" value={data.recipientName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Service Client SODECI" /></div>
          <div><label className={labelClass}>Adresse de l'entreprise</label><input type="text" name="recipientAddress" value={data.recipientAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Abidjan, Plateau" /></div>
          <div><label className={labelClass}>Lieu de rédaction</label><input type="text" name="location" value={data.location || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Fait à Abidjan" /></div>
          <div><label className={labelClass}>Date</label><input type="date" name="date" value={data.date || ''} onChange={handleChange} className={inputClass} /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>📄 Contenu de la Résiliation</h3>
        <div className="space-y-4">
          <div><label className={labelClass}>Objet</label><input type="text" name="subject" value={data.subject || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Résiliation de mon abonnement" /></div>
          <div><label className={labelClass}>Corps de la lettre</label><textarea name="content" value={data.content || ''} onChange={handleChange} className={`${inputClass} min-h-[150px] resize-y`} placeholder="Ex: Par la présente, je vous informe de ma décision de résilier mon contrat d'abonnement..." /></div>
          <div><label className={labelClass}>Signature (Nom)</label><input type="text" name="signature" value={data.signature || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Koffi Marc" /></div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResiliationForm;
"""

with open('src/components/AttestationForm.jsx', 'w', encoding='utf-8') as f:
    f.write(attestation_code)

with open('src/components/ResiliationForm.jsx', 'w', encoding='utf-8') as f:
    f.write(resiliation_code)
