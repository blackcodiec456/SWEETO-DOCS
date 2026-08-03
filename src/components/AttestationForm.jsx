import React from 'react';
import { motion } from 'framer-motion';
import AITrigger from './AITrigger';

const AttestationForm = ({ data, onChange, isDark, onAITrigger }) => {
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
        <h3 className={sectionTitleClass}>👤 Vos Informations (Le Déclarant)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom & Prénoms <AITrigger fieldName="Nom du déclarant" onClick={onAITrigger} /></label><input type="text" name="senderName" value={data.senderName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Jean Kouassi" /></div>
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
          <div><label className={labelClass}>Objet <AITrigger fieldName="Objet" onClick={onAITrigger} /></label><input type="text" name="subject" value={data.subject || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Attestation d'Hébergement" /></div>
          <div><label className={labelClass}>Texte de la déclaration (Je soussigné...) <AITrigger fieldName="Texte de la déclaration" onClick={onAITrigger} /></label><textarea name="content" value={data.content || ''} onChange={handleChange} className={`${inputClass} min-h-[150px] resize-y`} placeholder="Ex: Je soussigné M. Jean Kouassi, certifie sur l'honneur héberger à mon domicile..." /></div>
          <div><label className={labelClass}>Signature (Nom textuel)</label><input type="text" name="signature" value={data.signature || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Jean Kouassi" /></div>
          <div>
            <label className={labelClass}>Signature Manuscrite (Optionnel, format Image)</label>
            <input type="file" accept="image/png, image/jpeg" onChange={handleImageUpload} className={`w-full p-2.5 rounded-lg border file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold transition-colors ${isDark ? 'file:bg-blue-900/30 file:text-blue-400 text-gray-300 border-[#2a3142] hover:file:bg-blue-900/50' : 'file:bg-blue-50 file:text-blue-700 text-gray-700 border-gray-200 hover:file:bg-blue-100'}`} />
            {data.signatureImage && (
              <div className="mt-4 p-4 border rounded-lg bg-gray-50/50 dark:bg-black/20 flex flex-col items-center">
                <span className="text-xs text-gray-500 mb-2 uppercase font-bold tracking-wider">Aperçu de la signature</span>
                <img src={data.signatureImage} alt="Signature Preview" className="max-h-24 object-contain" />
                <button onClick={() => onChange({ ...data, signatureImage: null })} className="mt-3 text-xs text-red-500 hover:underline">Supprimer</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AttestationForm;
