import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Inject tabs into TopHeader
# We need to find the TopHeader return block
top_header_pattern = r'(<div className="flex items-center gap-4">.*?</div>)(\s*)(<div className="flex items-center gap-3">)'

tabs_injection = r"""\1\2
        {/* INJECTED TABS */}
        {selectedTemplate && docType && (
          <div className="hidden md:flex items-center gap-2 overflow-x-auto flex-1 justify-center px-4">
            {(docType === 'cv' ? cvTabs : lettreTabs).map((tab) => {
              const isActive = docType === 'cv' ? activeTab === tab.id : lettreTab === tab.id;
              return (
                <button 
                  key={tab.id} 
                  onClick={() => docType === 'cv' ? setActiveTab(tab.id) : setLettreTab(tab.id)} 
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${isActive ? (isDark ? 'bg-[#2a3142] text-white shadow-sm' : 'bg-blue-100 text-blue-700 shadow-sm') : (isDark ? 'text-gray-400 hover:text-white hover:bg-[#2a3142]/50' : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50')}`}
                >
                  {tab.icon && <span>{tab.icon}</span>}
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}\2\3"""

content = re.sub(top_header_pattern, tabs_injection, content, flags=re.DOTALL)

# 2. Remove the sticky blocks from cv and lettre
sticky_pattern = r'<div className=\{`sticky top-\[73px\].*?</div>\s*</div>\s*</div>'
content = re.sub(sticky_pattern, '', content, flags=re.DOTALL)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
