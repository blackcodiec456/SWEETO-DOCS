import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove all existing DownloadModal instances
modal_pattern = r'<DownloadModal\s+isOpen=\{showDownloadModal\}[^>]*\/>'
content = re.sub(modal_pattern, '', content)

# 2. Inject one global DownloadModal at the bottom, just before the closing </div> of the main App return.
# The end of the file looks like:
#         <main className="flex-1 overflow-y-auto">
#           {renderPageContent()}
#         </main>
#       </div>
#     </div>
#   );
# };

global_modal = """
      <DownloadModal 
        isOpen={showDownloadModal} 
        onClose={() => { 
          setShowDownloadModal(false); 
          if (currentUser) { 
            const subData = JSON.parse(localStorage.getItem(`sub_${currentUser.email}`) || '{}'); 
            const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0'); 
            setHasAccess((subData.expiresAt && new Date(subData.expiresAt) > new Date()) || docCredit > 0); 
          } 
        }} 
        type={page === 'lettre' ? 'lettre' : 'cv'} 
        cvData={cvData} 
        lettreData={lettreData} 
        template={selectedTemplate} 
        isDark={isDark} 
        hasAccess={hasAccess} 
        onPaymentSuccess={handlePaymentSuccess} 
        currentUser={currentUser} 
        onConsumeCredit={consumeCredit} 
      />
    </div>
  );
};
"""

content = re.sub(r'\s*</div>\s*\);\s*};\s*$', global_modal, content)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
