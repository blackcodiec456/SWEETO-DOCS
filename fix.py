import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Fix the messed up SharedHeader replacement
content = re.sub(r'bg-white border-gray-300 rounded-lg t  const TopHeader', r'bg-white border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";\n\n  const labelClass = lock text-sm font-semibold mb-2 ;\n\n  const TopHeader', content)

# Remove the trailing junk
junk_pattern = r'</aside>\s*</>\s*\);\s*013 3v1" /></svg>.*?</header>'
content = re.sub(junk_pattern, r'</aside>\n    </>\n  );', content, flags=re.DOTALL)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
