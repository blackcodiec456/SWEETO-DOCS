# -*- coding: utf-8 -*-
import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Imports
if 'import ContratBailForm' not in content:
    content = content.replace("import FactureForm from './components/FactureForm';",
                              "import FactureForm from './components/FactureForm';\nimport ContratBailForm from './components/ContratBailForm';\nimport ContratTravailForm from './components/ContratTravailForm';\nimport StatutsSocieteForm from './components/StatutsSocieteForm';")

# 2. States
if 'const [bailData' not in content:
    content = content.replace("const [factureData, setFactureData] = useState",
                              "const [bailData, setBailData] = useState({});\n  const [travailData, setTravailData] = useState({ contractType: 'CDD' });\n  const [statutsData, setStatutsData] = useState({ legalForm: 'SARL', capital: 1000000, parts: 100 });\n  const [factureData, setFactureData] = useState")

# 3. Templates
templates_str = """
  const bailTemplates = [
    { id: 'bail-1', name: 'Bail d\\'Habitation (Simple)', style: 'Classique', primary: '#047857', isPro: false },
    { id: 'bail-2', name: 'Bail Commercial', style: 'Juridique', primary: '#064e3b', isPro: true }
  ];
  const travailTemplates = [
    { id: 'trav-1', name: 'Contrat de Travail Standard', style: 'Classique', primary: '#b91c1c', isPro: false },
    { id: 'trav-2', name: 'Contrat de Travail (Cadre)', style: 'Juridique', primary: '#7f1d1d', isPro: true }
  ];
  const statutsTemplates = [
    { id: 'stat-1', name: 'Statuts SARL / SUARL', style: 'OHADA', primary: '#4338ca', isPro: true }
  ];
"""
if 'const bailTemplates =' not in content:
    content = content.replace('const factureTemplates = [', templates_str + '\n  const factureTemplates = [')

# 4. Sidebar Section
sidebar_section = """
           {!isSidebarCollapsed && <div className={`mt-6 mb-2 px-4 text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Juridique (Pro)</div>}
           {isSidebarCollapsed && <div className="mt-6 mb-2 border-t border-gray-200 dark:border-[#2a3142]"></div>}
           <button onClick={() => { setPage('bail'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition ${page === 'bail' && !selectedTemplate ? 'bg-blue-100 text-blue-700' : isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'} ${isSidebarCollapsed ? 'justify-center' : ''}`}>
             <span className="text-xl flex-shrink-0">🏠</span> 
             {!isSidebarCollapsed && <span className="whitespace-nowrap">Contrats de Bail</span>}
           </button>
           <button onClick={() => { setPage('travail'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition ${page === 'travail' && !selectedTemplate ? 'bg-blue-100 text-blue-700' : isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'} ${isSidebarCollapsed ? 'justify-center' : ''}`}>
             <span className="text-xl flex-shrink-0">🤝</span> 
             {!isSidebarCollapsed && <span className="whitespace-nowrap">Contrats de Travail</span>}
           </button>
           <button onClick={() => { setPage('statuts'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition ${page === 'statuts' && !selectedTemplate ? 'bg-blue-100 text-blue-700' : isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'} ${isSidebarCollapsed ? 'justify-center' : ''}`}>
             <span className="text-xl flex-shrink-0">🏛️</span> 
             {!isSidebarCollapsed && <span className="whitespace-nowrap">Statuts Entreprise</span>}
           </button>
"""
if '🏠' not in content:
    content = content.replace('<span className="whitespace-nowrap">Factures & Devis</span>}\n           </button>', '<span className="whitespace-nowrap">Factures & Devis</span>}\n           </button>\n' + sidebar_section)

# 5. Dashboard Cards
dashboard_cards = """
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} onClick={() => setPage('bail')} className={`p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500/50 hover:shadow-blue-900/20' : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-xl'}`}>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mb-4">🏠</div>
              <h2 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Contrats de Bail</h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Bail d'habitation ou commercial sécurisé.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} onClick={() => setPage('travail')} className={`p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500/50 hover:shadow-blue-900/20' : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-xl'}`}>
              <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center text-2xl mb-4">🤝</div>
              <h2 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Contrats de Travail</h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>CDD et CDI conformes au code du travail.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} onClick={() => setPage('statuts')} className={`p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500/50 hover:shadow-blue-900/20' : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-xl'}`}>
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl mb-4">🏛️</div>
              <h2 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Statuts de Société</h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Créez votre entreprise (SARL, SUARL).</p>
            </motion.div>
"""
if '🏠' not in content.split('// HOME PAGE')[1]:
    content = content.replace('Factures commerciales...</p>\n            </motion.div>', 'Factures commerciales...</p>\n            </motion.div>\n' + dashboard_cards)

# 6. Render Logic for the 3 pages
pages_logic = """
  // GENERIC PAGE GENERATOR FOR BAIL, TRAVAIL, STATUTS
  const renderLegalPage = (pageName, title, subtitle, templates, data, setData, FormComponent, icon) => {
    if (page === pageName && !selectedTemplate) {
      if (!currentUser) { setAuthPage('login'); return null; }
      return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{subtitle}</p>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {templates.map((template, idx) => (
                <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -8 }} onClick={() => { if (template.isPro && !hasAccess) { setShowDownloadModal(true); } else { setSelectedTemplate(template); } }} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-2xl transition-all">
                    <TemplatePreview template={template} type="lettre" size="md" />
                    {template.isPro && (
                       <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                       </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <button className="w-full py-2 bg-white text-gray-900 rounded-lg font-semibold">{template.isPro && !hasAccess ? 'Débloquer PRO' : 'Utiliser ce modèle'}</button>
                    </div>
                  </div>
                  <div className="mt-3">
                    <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{template.name}</h3>
                    <p className={`text-sm capitalize ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{template.style}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    if (page === pageName && selectedTemplate) {
      if (!currentUser) { setAuthPage('login'); return null; }
      return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
          <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
            <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
               <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
                 <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">{icon}</span> Éditeur Juridique</h2>
                 <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
               </div>
               <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                  <FormComponent data={data} onChange={setData} isDark={isDark} />
               </div>
            </div>
            <div className={`flex-1 p-4 lg:p-8 flex flex-col overflow-hidden ${isDark ? 'bg-[#0f1419]' : 'bg-gray-100'}`}>
               <div className="flex-1 bg-white dark:bg-[#1a1f2e] rounded-2xl shadow-sm border border-gray-200 dark:border-[#2a3142] overflow-hidden flex flex-col">
                  <div className={`p-3 border-b flex justify-between items-center bg-gray-50/50 dark:bg-[#151923]/50`}>
                     <div className="flex gap-2">
                       <span className="w-3 h-3 rounded-full bg-red-400"></span><span className="w-3 h-3 rounded-full bg-yellow-400"></span><span className="w-3 h-3 rounded-full bg-green-400"></span>
                     </div>
                     <div className={`text-xs font-medium px-3 py-1 rounded-full ${isDark ? 'bg-[#2a3142] text-gray-300' : 'bg-white text-gray-600 shadow-sm border border-gray-200'}`}>Le texte complet sera généré à l'export</div>
                  </div>
                  <div className="flex-1 p-8 overflow-y-auto bg-gray-100/50 dark:bg-black/20 flex justify-center custom-scrollbar">
                     <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-12 relative transition-all" style={{ fontFamily: '"Times New Roman", serif', color: '#000' }}>
                        <h1 className="text-2xl font-bold text-center underline mb-8">APERÇU JURIDIQUE</h1>
                        <p className="text-gray-500 italic text-center mb-10">Les clauses légales complexes seront insérées automatiquement lors du téléchargement du document avec vos informations.</p>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-5/6 h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-4/6 h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                     </div>
                  </div>
               </div>
               <div className="mt-4 flex justify-end gap-3 shrink-0">
                 <button onClick={() => { requireAuth(() => { setShowDownloadModal(true); }); }} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-all flex items-center gap-2">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                   Télécharger le Document
                 </button>
               </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };
"""
if '// GENERIC PAGE GENERATOR' not in content:
    content = content.replace('  // HOME PAGE', pages_logic + '\n  // HOME PAGE')

# Render the pages
render_pages = """
  {renderLegalPage('bail', 'Contrats de Bail', 'Créez votre contrat de location de manière sécurisée.', bailTemplates, bailData, setBailData, ContratBailForm, '🏠')}
  {renderLegalPage('travail', 'Contrats de Travail', 'Générez des CDD et CDI conformes.', travailTemplates, travailData, setTravailData, ContratTravailForm, '🤝')}
  {renderLegalPage('statuts', 'Statuts de Société', 'Rédigez les statuts pour la création de votre entreprise.', statutsTemplates, statutsData, setStatutsData, StatutsSocieteForm, '🏛️')}
"""
if 'renderLegalPage(\'bail\'' not in content:
    content = content.replace('// FACTURE PAGE - Template Selection', render_pages + '\n  // FACTURE PAGE - Template Selection')

# 7. Update DownloadModal Props
modal_pattern = r'const DownloadModal = \(\{ isOpen, onClose, type, cvData, lettreData, attestationData, resiliationData, factureData, template, isDark, hasAccess, onPaymentSuccess, currentUser, onConsumeCredit \}\) => \{.*?(?=const handleAction =)'
match = re.search(modal_pattern, content, flags=re.DOTALL)
if match:
    new_modal = """const DownloadModal = ({ isOpen, onClose, type, cvData, lettreData, attestationData, resiliationData, factureData, bailData, travailData, statutsData, template, isDark, hasAccess, onPaymentSuccess, currentUser, onConsumeCredit }) => {
  if (!isOpen) return null;

  const generateWordContent = () => {
    if (type === 'cv') {
      const fullName = `${cvData.firstName} ${cvData.lastName}`.trim() || 'Votre Nom';
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>CV</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#1e293b;}h1{color:${template.primary};border-bottom:3px solid ${template.accent};padding-bottom:10px;}h2{color:${template.primary};margin-top:20px;}.section{margin-bottom:20px;}.contact{background:${template.primary};color:white;padding:20px;border-radius:8px;}.contact h3{color:white;}.exp,.form{margin-bottom:15px;padding:10px;border-left:3px solid ${template.accent};padding-left:15px;}</style></head><body>`;
      html += `<h1>${fullName}</h1><p style="font-size:16px;color:#64748b;">${cvData.jobTitle || ''}</p>`;
      html += `<div class="contact"><h3>Contact</h3><p>${cvData.email || ''}<br>${cvData.phone || ''}<br>${[cvData.address, cvData.city].filter(Boolean).join(', ')}</p>`;
      if (cvData.skills) html += `<h3>Compétences</h3><p>${cvData.skills}</p>`;
      if (cvData.languages) html += `<h3>Langues</h3><p>${cvData.languages}</p>`;
      html += `</div>`;
      if (cvData.profile) html += `<div class="section"><h2>Profil</h2><p>${cvData.profile}</p></div>`;
      html += `<div class="section"><h2>Expériences</h2>`;
      cvData.experiences.forEach(exp => { html += `<div class="exp"><strong>${exp.title || ''}</strong><br><em>${exp.company || ''}${exp.city ? ' - ' + exp.city : ''}${exp.start ? ' - ' + exp.start : ''}${exp.end ? ' - ' + exp.end : ''}</em><p>${exp.description || ''}</p></div>`; });
      html += `</div><div class="section"><h2>Formation</h2>`;
      cvData.formations.forEach(form => { html += `<div class="form"><strong>${form.diploma || ''}</strong><br>${form.school || ''}${form.city ? ' - ' + form.city : ''}${form.year ? ' - ' + form.year : ''}</div>`; });
      html += `</div></body></html>`;
      return html;
    } else if (type === 'facture') {
      const items = factureData.items || [];
      const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.quantity) * parseFloat(item.price) || 0), 0);
      const tva = factureData.applyTVA === 'oui' ? subtotal * 0.18 : 0;
      const total = subtotal + tva;
      const today = factureData.date ? new Date(factureData.date).toLocaleDateString('fr-FR') : new Date().toLocaleDateString('fr-FR');
      
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Facture</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#1e293b;}h1{color:${template.primary};font-size:28px;text-transform:uppercase;}.header{display:flex;justify-content:space-between;border-bottom:3px solid ${template.primary};padding-bottom:20px;margin-bottom:30px;}.client{margin-left:40%;padding:20px;background:#f8fafc;border:1px solid #e2e8f0;margin-bottom:30px;}table{width:100%;border-collapse:collapse;margin-bottom:30px;}th{background:${template.primary};color:white;padding:10px;text-align:left;}td{padding:10px;border-bottom:1px solid #e2e8f0;}.totals{margin-left:50%;} .totals table td{border-bottom:none;padding:5px 10px;}.total-final{font-weight:bold;font-size:18px;border-top:2px solid ${template.primary} !important;color:${template.primary};}</style></head><body>`;
      
      html += `<div class="header"><div><h1>${factureData.invoiceType || 'Facture'}</h1><p><strong>N° :</strong> ${factureData.invoiceNumber || 'Brouillon'}<br><strong>Date :</strong> ${today}</p></div><div style="text-align:right;"><h2>${factureData.senderName || 'Votre Entreprise'}</h2><p>${factureData.senderAddress || ''}<br>${factureData.senderContact || ''}<br>${factureData.senderId || ''}</p></div></div>`;
      html += `<div class="client"><p style="font-weight:bold;font-size:12px;color:#64748b;text-transform:uppercase;">À L'ATTENTION DE :</p><h3 style="margin:5px 0;">${factureData.recipientName || 'Nom du Client'}</h3><p style="margin:0;">${factureData.recipientAddress || ''}</p></div>`;
      html += `<table><thead><tr><th>Désignation</th><th style="text-align:center;">Qté</th><th style="text-align:right;">Prix Unitaire</th><th style="text-align:right;">Total</th></tr></thead><tbody>`;
      items.forEach(item => {
         const rowTotal = (parseFloat(item.quantity) * parseFloat(item.price) || 0);
         html += `<tr><td>${item.description || ''}</td><td style="text-align:center;">${item.quantity || 0}</td><td style="text-align:right;">${(item.price || 0).toLocaleString('fr-FR')}</td><td style="text-align:right;">${rowTotal.toLocaleString('fr-FR')}</td></tr>`;
      });
      html += `</tbody></table>`;
      html += `<div class="totals"><table style="width:100%;">`;
      html += `<tr><td>Sous-total</td><td style="text-align:right;">${subtotal.toLocaleString('fr-FR')} FCFA</td></tr>`;
      if (factureData.applyTVA === 'oui') {
         html += `<tr><td>TVA (18%)</td><td style="text-align:right;">${tva.toLocaleString('fr-FR')} FCFA</td></tr>`;
      }
      html += `<tr><td class="total-final">TOTAL</td><td class="total-final" style="text-align:right;">${total.toLocaleString('fr-FR')} FCFA</td></tr>`;
      html += `</table></div>`;
      html += `<p style="text-align:center;color:#64748b;font-size:12px;margin-top:50px;border-top:1px solid #e2e8f0;padding-top:20px;">Merci de votre confiance.</p></body></html>`;
      return html;
    } else if (type === 'bail') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Contrat de Bail</title><style>body{font-family:"Times New Roman",serif;padding:60px;color:#000;line-height:1.6;}h1{text-align:center;text-decoration:underline;margin-bottom:40px;font-size:24px;}h2{font-size:18px;margin-top:30px;text-decoration:underline;}p{margin-bottom:15px;text-align:justify;}</style></head><body>`;
      html += `<h1>CONTRAT DE BAIL À USAGE D'HABITATION</h1>`;
      html += `<p><strong>ENTRE LES SOUSSIGNÉS :</strong></p>`;
      html += `<p><strong>M/Mme ${bailData.bailleurName || '__________________'}</strong>, titulaire de la pièce d'identité n° ${bailData.bailleurId || '__________________'}, ci-après dénommé(e) <strong>"LE BAILLEUR"</strong>, d'une part,</p>`;
      html += `<p>ET</p>`;
      html += `<p><strong>M/Mme ${bailData.preneurName || '__________________'}</strong>, titulaire de la pièce d'identité n° ${bailData.preneurId || '__________________'}, ci-après dénommé(e) <strong>"LE PRENEUR"</strong>, d'autre part.</p>`;
      html += `<h2>ARTICLE 1 : DESIGNATION DES LOCAUX</h2>`;
      html += `<p>Le Bailleur donne en location au Preneur les locaux sis à ${bailData.locationAddress || '__________________'}, consitant en : ${bailData.description || '__________________'}.</p>`;
      html += `<h2>ARTICLE 2 : LOYER ET CAUTIONS</h2>`;
      html += `<p>Le loyer mensuel est fixé à la somme de <strong>${bailData.loyer || '________'} FCFA</strong>.<br>Le Preneur verse à la signature les sommes suivantes :<br>- Caution : ${bailData.cautionMois || '_'} mois.<br>- Avance : ${bailData.avanceMois || '_'} mois.</p>`;
      html += `<h2>ARTICLE 3 : SIGNATURES</h2>`;
      html += `<p>Fait à ${bailData.city || '__________________'}, le ${bailData.date ? new Date(bailData.date).toLocaleDateString('fr-FR') : '__________________'}</p>`;
      html += `<table style="width:100%;margin-top:50px;"><tr><td style="text-align:left;"><strong>LE BAILLEUR</strong></td><td style="text-align:right;"><strong>LE PRENEUR</strong></td></tr></table>`;
      html += `</body></html>`;
      return html;
    } else if (type === 'travail') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Contrat de Travail</title><style>body{font-family:"Times New Roman",serif;padding:60px;color:#000;line-height:1.6;}h1{text-align:center;text-decoration:underline;margin-bottom:40px;font-size:24px;}h2{font-size:18px;margin-top:30px;text-decoration:underline;}p{margin-bottom:15px;text-align:justify;}</style></head><body>`;
      html += `<h1>CONTRAT DE TRAVAIL (${travailData.contractType || 'CDD'})</h1>`;
      html += `<p><strong>ENTRE :</strong></p>`;
      html += `<p>La société <strong>${travailData.companyName || '__________________'}</strong>, représentée par ${travailData.employerName || '__________________'}, ci-après dénommée <strong>"L'EMPLOYEUR"</strong>,</p>`;
      html += `<p>ET</p>`;
      html += `<p><strong>M/Mme ${travailData.employeeName || '__________________'}</strong>, titulaire de la pièce d'identité n° ${travailData.employeeId || '__________________'}, ci-après dénommé(e) <strong>"LE SALARIÉ"</strong>.</p>`;
      html += `<h2>ARTICLE 1 : ENGAGEMENT</h2>`;
      html += `<p>L'Employeur engage le Salarié en qualité de <strong>${travailData.jobTitle || '__________________'}</strong> à compter du ${travailData.startDate ? new Date(travailData.startDate).toLocaleDateString('fr-FR') : '__________________'}. ${travailData.contractType === 'CDD' ? `Ce contrat est conclu pour une durée de ${travailData.duration || '_'} mois.` : 'Ce contrat est conclu pour une durée indéterminée.'}</p>`;
      html += `<h2>ARTICLE 2 : RÉMUNÉRATION ET LIEU DE TRAVAIL</h2>`;
      html += `<p>Le Salarié percevra un salaire net mensuel de <strong>${travailData.salary || '________'} FCFA</strong>. Le lieu de travail est fixé à : ${travailData.location || '__________________'}.</p>`;
      html += `<table style="width:100%;margin-top:80px;"><tr><td style="text-align:left;"><strong>L'EMPLOYEUR</strong></td><td style="text-align:right;"><strong>LE SALARIÉ</strong></td></tr></table>`;
      html += `</body></html>`;
      return html;
    } else if (type === 'statuts') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Statuts de Société</title><style>body{font-family:"Times New Roman",serif;padding:60px;color:#000;line-height:1.6;}h1{text-align:center;text-decoration:underline;margin-bottom:40px;font-size:24px;}h2{font-size:18px;margin-top:30px;text-decoration:underline;}p{margin-bottom:15px;text-align:justify;}</style></head><body>`;
      html += `<h1>STATUTS DE LA SOCIÉTÉ ${statutsData.legalForm || 'SARL'} "${statutsData.companyName || '__________________'}"</h1>`;
      html += `<h2>ARTICLE 1 : FORME JURIDIQUE ET DÉNOMINATION</h2>`;
      html += `<p>Il est formé entre les propriétaires des parts sociales ci-après créées une société commerciale de forme <strong>${statutsData.legalForm || 'SARL'}</strong>, qui sera régie par l'Acte uniforme de l'OHADA. Elle prend la dénomination : <strong>${statutsData.companyName || '__________________'}</strong>.</p>`;
      html += `<h2>ARTICLE 2 : OBJET SOCIAL</h2>`;
      html += `<p>La société a pour objet en République de Côte d'Ivoire et à l'étranger :<br>${statutsData.objet || '__________________'}.</p>`;
      html += `<h2>ARTICLE 3 : SIÈGE SOCIAL ET CAPITAL</h2>`;
      html += `<p>Le siège social est fixé à : ${statutsData.address || '__________________'}.<br>Le capital social est fixé à la somme de <strong>${statutsData.capital || '1000000'} FCFA</strong>, divisé en ${statutsData.parts || '100'} parts sociales, libérées et souscrites en totalité.</p>`;
      html += `<h2>ARTICLE 4 : GÉRANCE</h2>`;
      html += `<p>La société est gérée par <strong>${statutsData.gerant || '__________________'}</strong>, désigné(e) pour une durée indéterminée.</p>`;
      html += `<p style="margin-top:50px;">Fait à ${statutsData.city || '__________________'}, pour servir et valoir ce que de droit.</p>`;
      html += `<p style="margin-top:50px;text-align:right;"><strong>SIGNATURE(S)</strong></p>`;
      html += `</body></html>`;
      return html;
    } else if (type === 'attestation') {
      const today = new Date(attestationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Attestation</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;text-align:center;font-size:24px;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${attestationData.senderName || 'Votre Nom'}</h1><p>${attestationData.senderAddress || ''}<br>${attestationData.senderContact || ''}</p></div><div style="text-align:right;"><p>${attestationData.location || ''}, le ${today}</p></div></div>`;
      if (attestationData.recipientName) {
         html += `<div class="recipient"><p><strong>À l'attention de :</strong><br>${attestationData.recipientName}</p></div>`;
      }
      html += `<div class="subject">Objet : ${attestationData.subject || 'Attestation'}</div>`;
      html += `<p>${attestationData.content ? attestationData.content.replace(/\\n/g, '<br>') : ''}</p>`;
      html += `<div class="signature">Signature<br><br>${attestationData.signature || attestationData.senderName || ''}</div></body></html>`;
      return html;
    } else if (type === 'resiliation') {
      const today = new Date(resiliationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Résiliation</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;text-align:right;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${resiliationData.senderName || 'Votre Nom'}</h1><p>${resiliationData.senderAddress || ''}<br>Contrat N°: ${resiliationData.contractNumber || ''}<br>${resiliationData.senderContact || ''}</p></div><div style="text-align:right;"><p>${resiliationData.location || ''}, le ${today}</p></div></div>`;
      html += `<div class="recipient"><p><strong>${resiliationData.recipientName || 'Service Client'}</strong><br>${resiliationData.recipientAddress || ''}</p></div>`;
      html += `<div class="subject">Objet : ${resiliationData.subject || 'Résiliation d\\'abonnement'}</div>`;
      html += `<p>${resiliationData.content ? resiliationData.content.replace(/\\n/g, '<br>') : ''}</p>`;
      html += `<div class="signature">Signature<br><br>${resiliationData.signature || resiliationData.senderName || ''}</div></body></html>`;
      return html;
    } else {
      const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Lettre</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${lettreData.senderName || 'Votre Nom'}</h1><p>${lettreData.senderAddress || ''}<br>${lettreData.senderCity || ''}<br>${lettreData.senderPhone || ''}<br>${lettreData.senderEmail || ''}</p></div><div style="text-align:right;"><p>${lettreData.senderCity || ''}, le ${today}</p></div></div>`;
      html += `<div class="recipient"><p><strong>${lettreData.recruiterName || 'Responsable'}</strong><br>${lettreData.companyName || ''}<br>${lettreData.companyAddress || ''}<br>${lettreData.companyCity || ''}</p></div>`;
      html += `<div class="subject">Objet : ${lettreData.letterSubject || ''}</div>`;
      html += `<p>${lettreData.recruiterName || 'Madame, Monsieur'},</p>`;
      if (lettreData.introduction) html += `<p>${lettreData.introduction}</p>`;
      if (lettreData.paragraph1) html += `<p>${lettreData.paragraph1}</p>`;
      if (lettreData.paragraph2) html += `<p>${lettreData.paragraph2}</p>`;
      if (lettreData.paragraph3) html += `<p>${lettreData.paragraph3}</p>`;
      if (lettreData.conclusion) html += `<p>${lettreData.conclusion}</p>`;
      html += `<p>Dans l'attente de votre retour, je vous prie d'agréer l'expression de mes salutations distinguées.</p>`;
      html += `<div class="signature">${lettreData.senderName || 'Votre Nom'}</div></body></html>`;
      return html;
    }
  };

  const downloadWord = () => {
    const content = generateWordContent();
    const blob = new Blob(['\\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    let filename = 'Document';
    if (type === 'cv') filename = 'CV';
    if (type === 'lettre') filename = 'Lettre_Motivation';
    if (type === 'attestation') filename = 'Attestation';
    if (type === 'resiliation') filename = 'Resiliation';
    if (type === 'facture') filename = (factureData && factureData.invoiceType) ? factureData.invoiceType.replace(' ', '_') : 'Facture';
    if (type === 'bail') filename = 'Contrat_de_Bail';
    if (type === 'travail') filename = 'Contrat_de_Travail';
    if (type === 'statuts') filename = 'Statuts_Societe';
    
    link.download = `${filename}_SWEETO-DOCS.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };
"""
    content = content.replace(match.group(0), new_modal)

# 8. Update render of DownloadModal to pass the new states
modal_render_pattern = r'<DownloadModal\s+isOpen=\{showDownloadModal\}[^>]*/>'
match_render = re.search(modal_render_pattern, content, flags=re.DOTALL)
if match_render:
    new_modal_render = """<DownloadModal 
        isOpen={showDownloadModal} 
        onClose={() => { 
          setShowDownloadModal(false); 
          if (currentUser) { 
            const subData = JSON.parse(localStorage.getItem(`sub_${currentUser.email}`) || '{}'); 
            const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0'); 
            setHasAccess((subData.expiresAt && new Date(subData.expiresAt) > new Date()) || docCredit > 0); 
          } 
        }} 
        type={page === 'home' || page === 'library' ? 'premium' : page} 
        cvData={cvData} 
        lettreData={lettreData} 
        attestationData={attestationData}
        resiliationData={resiliationData}
        factureData={factureData}
        bailData={bailData}
        travailData={travailData}
        statutsData={statutsData}
        template={selectedTemplate} 
        isDark={isDark} 
        hasAccess={hasAccess} 
        onPaymentSuccess={handlePaymentSuccess} 
        currentUser={currentUser} 
        onConsumeCredit={consumeCredit} 
      />"""
    content = content.replace(match_render.group(0), new_modal_render)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
