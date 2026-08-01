# -*- coding: utf-8 -*-
import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Imports
if 'import FactureForm' not in content:
    content = content.replace("import ResiliationForm from './components/ResiliationForm';",
                              "import ResiliationForm from './components/ResiliationForm';\nimport FactureForm from './components/FactureForm';")

# 2. States
if 'const [factureData' not in content:
    content = content.replace('const [resiliationData, setResiliationData] = useState({});',
                              "const [resiliationData, setResiliationData] = useState({});\n  const [factureData, setFactureData] = useState({ invoiceType: 'Facture', items: [{description: '', quantity: 1, price: 0}], applyTVA: 'non' });")

# 3. Templates
templates_str = """
  const factureTemplates = [
    { id: 'fac-1', name: 'Standard (PME)', style: 'Classique', primary: '#3b82f6', isPro: false },
    { id: 'fac-2', name: 'Design Pro', style: 'Moderne', primary: '#0f172a', isPro: true }
  ];
"""
if 'const factureTemplates =' not in content:
    content = content.replace('const attestationTemplates = [', templates_str + '\n  const attestationTemplates = [')

# 4. Sidebar Button
sidebar_button = """
           <button onClick={() => { setPage('facture'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition ${page === 'facture' && !selectedTemplate ? 'bg-blue-100 text-blue-700' : isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'} ${isSidebarCollapsed ? 'justify-center' : ''}`}>
             <span className="text-xl flex-shrink-0">🧾</span> 
             {!isSidebarCollapsed && <span className="whitespace-nowrap">Factures & Devis</span>}
           </button>
"""
if '🧾' not in content:
    content = content.replace('<span className="whitespace-nowrap">Résiliations</span>}\n           </button>', '<span className="whitespace-nowrap">Résiliations</span>}\n           </button>\n' + sidebar_button)

# 5. Dashboard Card
dashboard_card = """
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} onClick={() => setPage('facture')} className={`p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500/50 hover:shadow-blue-900/20' : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-xl'}`}>
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl mb-4">🧾</div>
              <h2 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Factures & Devis</h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Proforma, Factures commerciales...</p>
            </motion.div>
"""
if '🧾' not in content.split('// HOME PAGE')[1]:
    content = content.replace('</p>\n            </motion.div>\n          </div>', '</p>\n            </motion.div>\n' + dashboard_card + '          </div>')

# 6. TemplatePreview update for facture
preview_facture = """    } else if (type === 'facture') {
      return (
        <div className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm bg-white p-3 flex flex-col`} style={{ color: '#1e293b' }}>
          <div className="flex justify-between border-b pb-2 mb-2" style={{ borderColor: template.primary }}>
            <div>
              <div className="font-bold uppercase text-[1.2em]" style={{ color: template.primary }}>{template.name === 'Design Pro' ? 'FACTURE PRO' : 'FACTURE'}</div>
              <div className="h-1 w-12 rounded mt-1 bg-gray-300"></div>
            </div>
            <div className="text-right">
              <div className="h-1.5 w-16 rounded bg-gray-200 mb-1"></div>
              <div className="h-1 w-12 rounded bg-gray-200 ml-auto"></div>
            </div>
          </div>
          <div className="flex justify-between mb-3">
             <div className="w-1/3">
                <div className="h-1.5 w-12 bg-gray-300 rounded mb-1"></div>
                <div className="h-1 w-16 bg-gray-200 rounded"></div>
             </div>
             <div className="w-1/3 text-right">
                <div className="h-1.5 w-12 bg-gray-300 rounded mb-1 ml-auto"></div>
                <div className="h-1 w-16 bg-gray-200 rounded ml-auto"></div>
             </div>
          </div>
          <div className="border border-gray-200 rounded text-center py-1 bg-gray-50 flex mb-2 font-bold opacity-70">
             <div className="w-1/2">Description</div><div className="w-1/4">Qté</div><div className="w-1/4">Prix</div>
          </div>
          <div className="flex mb-1">
             <div className="w-1/2 h-1 bg-gray-200 rounded"></div><div className="w-1/4 h-1 bg-gray-200 rounded mx-1"></div><div className="w-1/4 h-1 bg-gray-200 rounded"></div>
          </div>
          <div className="flex mb-2">
             <div className="w-1/2 h-1 bg-gray-200 rounded"></div><div className="w-1/4 h-1 bg-gray-200 rounded mx-1"></div><div className="w-1/4 h-1 bg-gray-200 rounded"></div>
          </div>
          <div className="mt-auto ml-auto w-1/3 pt-1 border-t-2 border-gray-200 flex justify-between font-bold" style={{ color: template.primary }}>
             <div>TOTAL</div><div>---</div>
          </div>
        </div>
      );
    } else {"""
if 'type === \'facture\'' not in content:
    content = content.replace('    } else {', preview_facture)

# 7. Render Block
facture_page = """
  // FACTURE PAGE - Template Selection
  if (page === 'facture' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Créer une <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Facture ou Devis</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Professionnalisez votre entreprise avec des factures parfaites.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {factureTemplates.map((template, idx) => (
              <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -8 }} onClick={() => { if (template.isPro && !hasAccess) { setShowDownloadModal(true); } else { setSelectedTemplate(template); } }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-2xl transition-all">
                  <TemplatePreview template={template} type="facture" size="md" />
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

  // FACTURE PAGE - Editor
  if (page === 'facture' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    
    // Live calculate totals
    const items = factureData.items || [];
    const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.quantity) * parseFloat(item.price) || 0), 0);
    const tva = factureData.applyTVA === 'oui' ? subtotal * 0.18 : 0;
    const total = subtotal + tva;
    
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
             <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
               <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">🧾</span> Éditeur de Facture</h2>
               <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <FactureForm data={factureData} onChange={setFactureData} isDark={isDark} />
             </div>
          </div>
          
          <div className={`flex-1 p-4 lg:p-8 flex flex-col overflow-hidden ${isDark ? 'bg-[#0f1419]' : 'bg-gray-100'}`}>
             <div className="flex-1 bg-white dark:bg-[#1a1f2e] rounded-2xl shadow-sm border border-gray-200 dark:border-[#2a3142] overflow-hidden flex flex-col">
                <div className={`p-3 border-b flex justify-between items-center bg-gray-50/50 dark:bg-[#151923]/50`}>
                   <div className="flex gap-2">
                     <span className="w-3 h-3 rounded-full bg-red-400"></span>
                     <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                     <span className="w-3 h-3 rounded-full bg-green-400"></span>
                   </div>
                   <div className={`text-xs font-medium px-3 py-1 rounded-full ${isDark ? 'bg-[#2a3142] text-gray-300' : 'bg-white text-gray-600 shadow-sm border border-gray-200'}`}>Aperçu en direct (Non cliquable)</div>
                </div>
                <div className="flex-1 p-8 overflow-y-auto bg-gray-100/50 dark:bg-black/20 flex justify-center custom-scrollbar">
                   <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-10 relative transition-all text-gray-900" style={{ fontFamily: '"Inter", sans-serif' }}>
                      <div className="flex justify-between border-b-[3px] pb-6 mb-8" style={{ borderColor: selectedTemplate.primary }}>
                         <div>
                            <h1 className="text-4xl font-extrabold uppercase mb-2" style={{ color: selectedTemplate.primary }}>{factureData.invoiceType || 'Facture'}</h1>
                            <p className="text-gray-500 font-medium">N° {factureData.invoiceNumber || 'Brouillon'}</p>
                            <p className="text-gray-500 font-medium">Date: {factureData.date ? new Date(factureData.date).toLocaleDateString('fr-FR') : 'JJ/MM/AAAA'}</p>
                         </div>
                         <div className="text-right">
                            <h2 className="text-xl font-bold" style={{ color: selectedTemplate.primary }}>{factureData.senderName || 'Votre Entreprise'}</h2>
                            <p className="text-gray-600 whitespace-pre-line">{factureData.senderAddress || ''}</p>
                            <p className="text-gray-600">{factureData.senderContact || ''}</p>
                            <p className="text-gray-600 text-sm">{factureData.senderId || ''}</p>
                         </div>
                      </div>
                      
                      <div className="mb-10 p-6 rounded-lg bg-gray-50 border border-gray-100 w-2/3 ml-auto">
                         <p className="text-sm text-gray-500 font-bold uppercase mb-1">À L'ATTENTION DE :</p>
                         <h3 className="text-lg font-bold text-gray-900">{factureData.recipientName || 'Nom du Client'}</h3>
                         <p className="text-gray-700">{factureData.recipientAddress || 'Adresse du client'}</p>
                      </div>

                      <table className="w-full mb-8 border-collapse">
                        <thead>
                           <tr className="border-b-2" style={{ borderColor: selectedTemplate.primary }}>
                             <th className="py-3 text-left text-gray-600 uppercase text-sm font-bold w-[50%]">Désignation</th>
                             <th className="py-3 text-center text-gray-600 uppercase text-sm font-bold w-[15%]">Quantité</th>
                             <th className="py-3 text-right text-gray-600 uppercase text-sm font-bold w-[17.5%]">Prix Unitaire</th>
                             <th className="py-3 text-right text-gray-600 uppercase text-sm font-bold w-[17.5%]">Total</th>
                           </tr>
                        </thead>
                        <tbody>
                           {items.map((item, idx) => (
                              <tr key={idx} className="border-b border-gray-100">
                                <td className="py-3 text-left text-gray-800">{item.description || '...'}</td>
                                <td className="py-3 text-center text-gray-800">{item.quantity || 0}</td>
                                <td className="py-3 text-right text-gray-800">{(item.price || 0).toLocaleString('fr-FR')}</td>
                                <td className="py-3 text-right text-gray-900 font-medium">{((item.quantity || 0) * (item.price || 0)).toLocaleString('fr-FR')}</td>
                              </tr>
                           ))}
                        </tbody>
                      </table>

                      <div className="w-1/2 ml-auto mb-10">
                         <div className="flex justify-between py-2 text-gray-600">
                            <span>Sous-total</span>
                            <span>{subtotal.toLocaleString('fr-FR')} FCFA</span>
                         </div>
                         {factureData.applyTVA === 'oui' && (
                           <div className="flex justify-between py-2 text-gray-600">
                              <span>TVA (18%)</span>
                              <span>{tva.toLocaleString('fr-FR')} FCFA</span>
                           </div>
                         )}
                         <div className="flex justify-between py-3 text-xl font-bold border-t-2" style={{ color: selectedTemplate.primary, borderColor: selectedTemplate.primary }}>
                            <span>TOTAL</span>
                            <span>{total.toLocaleString('fr-FR')} FCFA</span>
                         </div>
                      </div>

                      <div className="mt-auto pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
                         Merci de votre confiance. En cas de retard de paiement, des pénalités pourront être appliquées.
                      </div>
                   </div>
                </div>
             </div>
             <div className="mt-4 flex justify-end gap-3 shrink-0">
               <button onClick={() => { requireAuth(() => { setShowDownloadModal(true); }); }} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-all flex items-center gap-2">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                 Télécharger le PDF
               </button>
             </div>
          </div>
        </div>
      </div>
    );
  }
"""
if '// FACTURE PAGE' not in content:
    content = content.replace('  // ATTESTATION PAGE - Template Selection', facture_page + '\n  // ATTESTATION PAGE - Template Selection')

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
