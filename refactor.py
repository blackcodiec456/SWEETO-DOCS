import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Add isSidebarOpen to state variables
if 'const [isSidebarOpen' not in content:
    content = content.replace('const [hasAccess, setHasAccess] = useState(false);', 
                              'const [hasAccess, setHasAccess] = useState(false);\n  const [isSidebarOpen, setIsSidebarOpen] = useState(false);')

# Find the start of the return blocks
auth_page_idx = content.find('  // AUTH PAGE')

top_part = content[:auth_page_idx]
bottom_part = content[auth_page_idx:]

bottom_part = re.sub(r'<\s*SharedHeader[^>]*/>', '', bottom_part)
home_header_pattern = r'<header className=\{`sticky top-0 z-50 border-b shadow-sm backdrop-blur-lg[^<]*<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">.*?</header>'
bottom_part = re.sub(home_header_pattern, '', bottom_part, flags=re.DOTALL)

global_return = """
  const renderPageContent = () => {
"""

auth_end_idx = bottom_part.find('  // HOME PAGE')

auth_logic = bottom_part[:auth_end_idx]
pages_logic = bottom_part[auth_end_idx:]

pages_logic = re.sub(r'\s*};\s*export default App;\s*$', '', pages_logic)

global_return += pages_logic
global_return += """
  };

  return (
    <div className={`flex h-screen overflow-hidden ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <TopHeader />
        <main className="flex-1 overflow-y-auto">
          {renderPageContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
"""

new_content = top_part + auth_logic + global_return

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(new_content)
