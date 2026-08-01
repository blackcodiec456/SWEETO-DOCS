# -*- coding: utf-8 -*-
import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Import OnboardingTour
if 'import OnboardingTour' not in content:
    content = content.replace("import { motion, AnimatePresence } from 'framer-motion';",
                              "import { motion, AnimatePresence } from 'framer-motion';\nimport OnboardingTour from './components/OnboardingTour';")

# 2. Add showTour state and useEffect
if 'const [showTour' not in content:
    content = content.replace('const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);',
                              'const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);\n  const [showTour, setShowTour] = useState(false);\n\n  useEffect(() => {\n    if (!localStorage.getItem("hasSeenTour")) {\n      setShowTour(true);\n    }\n  }, []);')

# 3. Add ids to elements in Sidebar
content = content.replace('<button onClick={() => { setPage(\'home\');', '<button id="tour-home-btn" onClick={() => { setPage(\'home\');')
content = content.replace('<button onClick={() => { requireAuth(() => { if (!hasAccess)', '<button id="tour-library-btn" onClick={() => { requireAuth(() => { if (!hasAccess)')
content = content.replace('<button onClick={() => { setPage(\'cv\');', '<button id="tour-cv-btn" onClick={() => { setPage(\'cv\');')
content = content.replace('<button onClick={() => { setPage(\'lettre\');', '<button id="tour-lettres-btn" onClick={() => { setPage(\'lettre\');')

# 4. Render OnboardingTour at the bottom of the App
if '<OnboardingTour' not in content:
    tour_tag = """
      <OnboardingTour 
        isOpen={showTour} 
        onClose={() => { setShowTour(false); localStorage.setItem('hasSeenTour', 'true'); }} 
        isDark={isDark} 
      />
    </div>
  );
};
"""
    content = re.sub(r'\s*</div>\s*\);\s*};\s*$', tour_tag, content)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
