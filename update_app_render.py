# -*- coding: utf-8 -*-
import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

attestation_block = """
  // ATTESTATION PAGE - Template Selection
  if (page === 'attestation' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Attestations <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Administratives</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Choisissez un modèle et générez votre document en 2 minutes.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {attestationTemplates.map((template, idx) => (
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

  // ATTESTATION PAGE - Editor
  if (page === 'attestation' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
             <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
               <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">📜</span> Éditeur d'Attestation</h2>
               <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <AttestationForm data={attestationData} onChange={setAttestationData} isDark={isDark} />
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
                   <div className={`text-xs font-medium px-3 py-1 rounded-full ${isDark ? 'bg-[#2a3142] text-gray-300' : 'bg-white text-gray-600 shadow-sm border border-gray-200'}`}>Aperçu en direct</div>
                </div>
                <div className="flex-1 p-8 overflow-y-auto bg-gray-100/50 dark:bg-black/20 flex justify-center custom-scrollbar">
                   <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-8 sm:p-12 relative transition-all" style={{ fontFamily: '"Inter", sans-serif' }}>
                      <TemplatePreview template={selectedTemplate} type="lettre" size="lg" />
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

  // RESILIATION PAGE - Template Selection
  if (page === 'resiliation' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Lettres de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Résiliation</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Résilez vos contrats simplement avec un modèle conforme.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {resiliationTemplates.map((template, idx) => (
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

  // RESILIATION PAGE - Editor
  if (page === 'resiliation' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
             <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
               <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">✂️</span> Éditeur de Résiliation</h2>
               <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <ResiliationForm data={resiliationData} onChange={setResiliationData} isDark={isDark} />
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
                   <div className={`text-xs font-medium px-3 py-1 rounded-full ${isDark ? 'bg-[#2a3142] text-gray-300' : 'bg-white text-gray-600 shadow-sm border border-gray-200'}`}>Aperçu en direct</div>
                </div>
                <div className="flex-1 p-8 overflow-y-auto bg-gray-100/50 dark:bg-black/20 flex justify-center custom-scrollbar">
                   <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-8 sm:p-12 relative transition-all" style={{ fontFamily: '"Inter", sans-serif' }}>
                      <TemplatePreview template={selectedTemplate} type="lettre" size="lg" />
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

if '// ATTESTATION PAGE' not in content:
    content = content.replace('  // LETTRE PAGE - Template Selection', attestation_block + '\n  // LETTRE PAGE - Template Selection')

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
