# -*- coding: utf-8 -*-
import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Imports
if 'import AttestationForm' not in content:
    content = content.replace("import OnboardingTour from './components/OnboardingTour';",
                              "import OnboardingTour from './components/OnboardingTour';\nimport AttestationForm from './components/AttestationForm';\nimport ResiliationForm from './components/ResiliationForm';")

# 2. States
if 'const [attestationData' not in content:
    content = content.replace('const [lettreData, setLettreData] = useState({',
                              'const [attestationData, setAttestationData] = useState({});\n  const [resiliationData, setResiliationData] = useState({});\n  const [lettreData, setLettreData] = useState({')

# 3. Templates
templates_str = """
  const attestationTemplates = [
    { id: 'att-1', name: 'Attestation d\\'Hébergement', style: 'Classique', isPro: false },
    { id: 'att-2', name: 'Attestation de Travail', style: 'Professionnel', isPro: true }
  ];
  const resiliationTemplates = [
    { id: 'res-1', name: 'Résiliation Standard', style: 'Simple', isPro: false },
    { id: 'res-2', name: 'Abonnement (Internet/TV)', style: 'Moderne', isPro: true }
  ];
"""
if 'const attestationTemplates' not in content:
    content = content.replace('const lettreTemplates = [', templates_str + '\n  const lettreTemplates = [')

# 4. Sidebar Buttons
sidebar_new_section = """
           {!isSidebarCollapsed && <div className={`mt-6 mb-2 px-4 text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Administratif</div>}
           {isSidebarCollapsed && <div className="mt-6 mb-2 border-t border-gray-200 dark:border-[#2a3142]"></div>}
           <button onClick={() => { setPage('attestation'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition ${page === 'attestation' && !selectedTemplate ? 'bg-blue-100 text-blue-700' : isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'} ${isSidebarCollapsed ? 'justify-center' : ''}`}>
             <span className="text-xl flex-shrink-0">📜</span> 
             {!isSidebarCollapsed && <span className="whitespace-nowrap">Attestations</span>}
           </button>
           <button onClick={() => { setPage('resiliation'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium transition ${page === 'resiliation' && !selectedTemplate ? 'bg-blue-100 text-blue-700' : isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'} ${isSidebarCollapsed ? 'justify-center' : ''}`}>
             <span className="text-xl flex-shrink-0">✂️</span> 
             {!isSidebarCollapsed && <span className="whitespace-nowrap">Résiliations</span>}
           </button>
"""
if '📜' not in content:
    content = content.replace('           <div className="mt-auto pt-4 border-t border-transparent">', sidebar_new_section + '\n           <div className="mt-auto pt-4 border-t border-transparent">')

# 5. Dashboard Cards (Home)
dashboard_cards = """
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} onClick={() => setPage('attestation')} className={`p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500/50 hover:shadow-blue-900/20' : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-xl'}`}>
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-2xl mb-4">📜</div>
              <h2 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Attestations Administratives</h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Hébergement, Travail, Revenus...</p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} onClick={() => setPage('resiliation')} className={`p-6 rounded-2xl cursor-pointer hover:-translate-y-1 transition-transform border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500/50 hover:shadow-blue-900/20' : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-xl'}`}>
              <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center text-2xl mb-4">✂️</div>
              <h2 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Lettres de Résiliation</h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Abonnements, Assurances, Baux...</p>
            </motion.div>
"""
if '📜' not in content.split('// HOME PAGE')[1]:
    content = content.replace('            </motion.div>\n          </div>\n\n          {/* Recent Documents */}', '            </motion.div>\n' + dashboard_cards + '          </div>\n\n          {/* Recent Documents */}')

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
