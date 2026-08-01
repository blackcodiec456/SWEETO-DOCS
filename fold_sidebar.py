import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add state variable
if 'const [isSidebarCollapsed' not in content:
    content = content.replace('const [isSidebarOpen, setIsSidebarOpen] = useState(false);',
                              'const [isSidebarOpen, setIsSidebarOpen] = useState(false);\n  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);')


# 2. Update Sidebar
sidebar_pattern = r'const Sidebar = \(\) => \((.*?)\n  \);'
match = re.search(sidebar_pattern, content, flags=re.DOTALL)
if match:
    old_sidebar = match.group(1)
    
    # Change w-64 to conditional
    new_sidebar = old_sidebar.replace('left-0 w-64 transform', 'left-0 ${isSidebarCollapsed ? \'w-20\' : \'w-64\'} transform')
    
    # Title
    new_sidebar = new_sidebar.replace('<h1 className={`text-lg font-bold ${isDark ? \'text-white\' : \'text-gray-900\'}`}>SWEETO-DOCS</h1>',
                                      '{!isSidebarCollapsed && <h1 className={`text-lg font-bold ${isDark ? \'text-white\' : \'text-gray-900\'}`}>SWEETO-DOCS</h1>}')
    
    # Accueil text
    new_sidebar = re.sub(r'Accueil\n\s*</button>', r'{!isSidebarCollapsed && <span>Accueil</span>}\n           </button>', new_sidebar)
    
    # Ma Bibliotheque text
    new_sidebar = re.sub(r'Ma Biblioth.+?que\n\s*</button>', r'{!isSidebarCollapsed && <span>Ma Biblioth\xc3\xa8que</span>}\n           </button>', new_sidebar)
    
    # Creation header
    new_sidebar = re.sub(r'<div className=\{`mt-6 mb-2 px-4 text-xs font-bold uppercase tracking-wider \$\{isDark \? \'text-gray-500\' : \'text-gray-400\'\}`\}>Cr\xc3\xa9ation</div>',
                         r'{!isSidebarCollapsed && <div className={`mt-6 mb-2 px-4 text-xs font-bold uppercase tracking-wider ${isDark ? \'text-gray-500\' : \'text-gray-400\'}`}>Cr\xc3\xa9ation</div>}', new_sidebar)
    
    # Modeles CV
    new_sidebar = re.sub(r'<span className="text-xl">.+?</span> Mod.+?les CV\n\s*</button>',
                         r'<span className="text-xl">\xf0\x9f\x93\x84</span> {!isSidebarCollapsed && <span>Mod\xc3\xa8les CV</span>}\n           </button>', new_sidebar)
    
    # Modeles Lettres
    new_sidebar = re.sub(r'<span className="text-xl">.+?</span> Mod.+?les Lettres\n\s*</button>',
                         r'<span className="text-xl">\xe2\x9c\x89\xef\xb8\x8f</span> {!isSidebarCollapsed && <span>Mod\xc3\xa8les Lettres</span>}\n           </button>', new_sidebar)

    # Add toggle button at the bottom of the sidebar flex container
    collapse_btn = """
           <div className="mt-auto pt-4 border-t border-transparent">
             <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className={`hidden md:flex items-center justify-center w-full p-3 rounded-xl transition ${isDark ? 'text-gray-400 hover:bg-[#2a3142] hover:text-white' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}>
               <svg className={`w-5 h-5 transform transition-transform ${isSidebarCollapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
             </button>
           </div>
        </div>
      </aside>"""
      
    new_sidebar = new_sidebar.replace('        </div>\n      </aside>', collapse_btn)

    content = content.replace(old_sidebar, new_sidebar)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
