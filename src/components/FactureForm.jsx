import React from 'react';
import { motion } from 'framer-motion';
import AITrigger from './AITrigger';

const FactureForm = ({ data, onChange, isDark, onAITrigger }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...(data.items || [])];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange({ ...data, items: newItems });
  };

  const addItem = () => {
    const newItems = [...(data.items || []), { description: '', quantity: 1, price: 0 }];
    onChange({ ...data, items: newItems });
  };

  const removeItem = (index) => {
    const newItems = (data.items || []).filter((_, i) => i !== index);
    onChange({ ...data, items: newItems });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, signature: reader.result });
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

  const items = data.items || [];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>🏢 Votre Entreprise (Émetteur)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom / Raison Sociale</label><input type="text" name="senderName" value={data.senderName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Mon Entreprise SARL" /></div>
          <div><label className={labelClass}>Adresse complète</label><input type="text" name="senderAddress" value={data.senderAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Abidjan, Cocody" /></div>
          <div><label className={labelClass}>Contact (Tél / Email)</label><input type="text" name="senderContact" value={data.senderContact || ''} onChange={handleChange} className={inputClass} placeholder="Ex: 01 02 03 04 05" /></div>
          <div><label className={labelClass}>N° RCCM / CC (Optionnel)</label><input type="text" name="senderId" value={data.senderId || ''} onChange={handleChange} className={inputClass} placeholder="Ex: CI-ABJ-2023-B-1234" /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>👤 Le Client (Destinataire)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Nom du Client / Entreprise <AITrigger fieldName="Nom du client" onClick={onAITrigger} /></label><input type="text" name="recipientName" value={data.recipientName || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Client ABC" /></div>
          <div><label className={labelClass}>Adresse du Client</label><input type="text" name="recipientAddress" value={data.recipientAddress || ''} onChange={handleChange} className={inputClass} placeholder="Ex: Yopougon, Zone Industrielle" /></div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>📄 Détails de la Facture</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Type de document</label>
            <select name="invoiceType" value={data.invoiceType || 'Facture'} onChange={handleChange} className={inputClass}>
              <option value="Facture">Facture</option>
              <option value="Facture Proforma">Facture Proforma</option>
              <option value="Devis">Devis</option>
            </select>
          </div>
          <div><label className={labelClass}>Numéro (Ex: FAC-2023-001)</label><input type="text" name="invoiceNumber" value={data.invoiceNumber || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Date de facturation</label><input type="date" name="date" value={data.date || ''} onChange={handleChange} className={inputClass} /></div>
          <div><label className={labelClass}>Appliquer la TVA (18%) ?</label>
            <select name="applyTVA" value={data.applyTVA || 'non'} onChange={handleChange} className={inputClass}>
              <option value="non">Non (Exonéré ou Non Assujetti)</option>
              <option value="oui">Oui (18%)</option>
            </select>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>🛒 Articles / Prestations</h3>
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className={`p-3 rounded-lg border flex flex-col md:flex-row gap-3 items-end ${isDark ? 'border-[#2a3142] bg-[#151923]' : 'border-gray-200 bg-gray-50'}`}>
              <div className="flex-1 w-full">
                <label className={labelClass}>Désignation <AITrigger fieldName="Services facturés" onClick={onAITrigger} /></label>
                <input type="text" value={item.description} onChange={(e) => handleItemChange(idx, 'description', e.target.value)} className={inputClass} placeholder="Ex: Création de site web" />
              </div>
              <div className="w-full md:w-24">
                <label className={labelClass}>Qté</label>
                <input type="number" min="1" value={item.quantity} onChange={(e) => handleItemChange(idx, 'quantity', parseFloat(e.target.value))} className={inputClass} />
              </div>
              <div className="w-full md:w-32">
                <label className={labelClass}>Prix Unitaire (FCFA)</label>
                <input type="number" min="0" value={item.price} onChange={(e) => handleItemChange(idx, 'price', parseFloat(e.target.value))} className={inputClass} />
              </div>
              <button onClick={() => removeItem(idx)} className="p-2.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition mb-[1px]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          ))}
          <button onClick={addItem} className={`w-full py-2.5 rounded-lg border-2 border-dashed flex items-center justify-center gap-2 transition font-medium ${isDark ? 'border-[#2a3142] text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10' : 'border-blue-200 text-blue-600 hover:border-blue-400 hover:bg-blue-50'}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Ajouter une ligne
          </button>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>✍️ Signature & Cachet (Optionnel)</h3>
        <div>
          <label className={labelClass}>Uploader votre signature ou cachet (Format Image)</label>
          <input type="file" accept="image/png, image/jpeg" onChange={handleImageUpload} className={`w-full p-2.5 rounded-lg border file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold transition-colors ${isDark ? 'file:bg-blue-900/30 file:text-blue-400 text-gray-300 border-[#2a3142] hover:file:bg-blue-900/50' : 'file:bg-blue-50 file:text-blue-700 text-gray-700 border-gray-200 hover:file:bg-blue-100'}`} />
          {data.signature && (
            <div className="mt-4 p-4 border rounded-lg bg-gray-50/50 dark:bg-black/20 flex flex-col items-center">
              <span className="text-xs text-gray-500 mb-2 uppercase font-bold tracking-wider">Aperçu de la signature</span>
              <img src={data.signature} alt="Signature Preview" className="max-h-24 object-contain" />
              <button onClick={() => onChange({ ...data, signature: null })} className="mt-3 text-xs text-red-500 hover:underline">Supprimer</button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FactureForm;
