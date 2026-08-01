# -*- coding: utf-8 -*-
import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# The exact block that was injected
bad_block = """    } else if (type === 'facture') {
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

# Replace ALL of them back to the original string
content = content.replace(bad_block, "    } else {")

# Now selectively inject it ONLY into TemplatePreview
# TemplatePreview looks like:
# const TemplatePreview = ({ template, type = 'cv', size = 'md' }) => { ... }
# We need to find the `    } else {` inside TemplatePreview.
# It's right before `// Default Lettre Layout` or something similar, or just find `if (type === 'cv') { ... } else {`

preview_pattern = r'(const TemplatePreview = \(\{.*?\}\) => \{.*?)(    \} else \{)'
match = re.search(preview_pattern, content, flags=re.DOTALL)
if match:
    content = content.replace(match.group(0), match.group(1) + bad_block)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
