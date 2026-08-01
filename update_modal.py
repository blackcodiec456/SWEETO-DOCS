# -*- coding: utf-8 -*-
import re

with open('src/App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update DownloadModal Props and generateWordContent
modal_pattern = r'const DownloadModal = \(\{ isOpen, onClose, type, cvData, lettreData, template, isDark, hasAccess, onPaymentSuccess, currentUser, onConsumeCredit \}\) => \{.*?(?=const handleAction =)'
match = re.search(modal_pattern, content, flags=re.DOTALL)
if match:
    new_modal = """const DownloadModal = ({ isOpen, onClose, type, cvData, lettreData, attestationData, resiliationData, template, isDark, hasAccess, onPaymentSuccess, currentUser, onConsumeCredit }) => {
  if (!isOpen) return null;

  const generateWordContent = () => {
    if (type === 'cv') {
      const fullName = `${cvData.firstName} ${cvData.lastName}`.trim() || 'Votre Nom';
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>CV</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#1e293b;}h1{color:${template.primary};border-bottom:3px solid ${template.accent};padding-bottom:10px;}h2{color:${template.primary};margin-top:20px;}.section{margin-bottom:20px;}.contact{background:${template.primary};color:white;padding:20px;border-radius:8px;}.contact h3{color:white;}.exp,.form{margin-bottom:15px;padding:10px;border-left:3px solid ${template.accent};padding-left:15px;}</style></head><body>`;
      html += `<h1>${fullName}</h1><p style="font-size:16px;color:#64748b;">${cvData.jobTitle || ''}</p>`;
      html += `<div class="contact"><h3>Contact</h3><p>${cvData.email || ''}<br>${cvData.phone || ''}<br>${[cvData.address, cvData.city].filter(Boolean).join(', ')}</p>`;
      if (cvData.skills) html += `<h3>Compétences</h3><p>${cvData.skills}</p>`;
      if (cvData.languages) html += `<h3>Langues</h3><p>${cvData.languages}</p>`;
      html += `</div>`;
      if (cvData.profile) html += `<div class="section"><h2>Profil</h2><p>${cvData.profile}</p></div>`;
      html += `<div class="section"><h2>Expériences</h2>`;
      cvData.experiences.forEach(exp => { html += `<div class="exp"><strong>${exp.title || ''}</strong><br><em>${exp.company || ''}${exp.city ? ' - ' + exp.city : ''}${exp.start ? ' - ' + exp.start : ''}${exp.end ? ' - ' + exp.end : ''}</em><p>${exp.description || ''}</p></div>`; });
      html += `</div><div class="section"><h2>Formation</h2>`;
      cvData.formations.forEach(form => { html += `<div class="form"><strong>${form.diploma || ''}</strong><br>${form.school || ''}${form.city ? ' - ' + form.city : ''}${form.year ? ' - ' + form.year : ''}</div>`; });
      html += `</div></body></html>`;
      return html;
    } else if (type === 'attestation') {
      const today = new Date(attestationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Attestation</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;text-align:center;font-size:24px;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${attestationData.senderName || 'Votre Nom'}</h1><p>${attestationData.senderAddress || ''}<br>${attestationData.senderContact || ''}</p></div><div style="text-align:right;"><p>${attestationData.location || ''}, le ${today}</p></div></div>`;
      if (attestationData.recipientName) {
         html += `<div class="recipient"><p><strong>À l'attention de :</strong><br>${attestationData.recipientName}</p></div>`;
      }
      html += `<div class="subject">Objet : ${attestationData.subject || 'Attestation'}</div>`;
      html += `<p>${attestationData.content ? attestationData.content.replace(/\\n/g, '<br>') : ''}</p>`;
      html += `<div class="signature">Signature<br><br>${attestationData.signature || attestationData.senderName || ''}</div></body></html>`;
      return html;
    } else if (type === 'resiliation') {
      const today = new Date(resiliationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Résiliation</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;text-align:right;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${resiliationData.senderName || 'Votre Nom'}</h1><p>${resiliationData.senderAddress || ''}<br>Contrat N°: ${resiliationData.contractNumber || ''}<br>${resiliationData.senderContact || ''}</p></div><div style="text-align:right;"><p>${resiliationData.location || ''}, le ${today}</p></div></div>`;
      html += `<div class="recipient"><p><strong>${resiliationData.recipientName || 'Service Client'}</strong><br>${resiliationData.recipientAddress || ''}</p></div>`;
      html += `<div class="subject">Objet : ${resiliationData.subject || 'Résiliation d\\'abonnement'}</div>`;
      html += `<p>${resiliationData.content ? resiliationData.content.replace(/\\n/g, '<br>') : ''}</p>`;
      html += `<div class="signature">Signature<br><br>${resiliationData.signature || resiliationData.senderName || ''}</div></body></html>`;
      return html;
    } else {
      const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Lettre</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${lettreData.senderName || 'Votre Nom'}</h1><p>${lettreData.senderAddress || ''}<br>${lettreData.senderCity || ''}<br>${lettreData.senderPhone || ''}<br>${lettreData.senderEmail || ''}</p></div><div style="text-align:right;"><p>${lettreData.senderCity || ''}, le ${today}</p></div></div>`;
      html += `<div class="recipient"><p><strong>${lettreData.recruiterName || 'Responsable'}</strong><br>${lettreData.companyName || ''}<br>${lettreData.companyAddress || ''}<br>${lettreData.companyCity || ''}</p></div>`;
      html += `<div class="subject">Objet : ${lettreData.letterSubject || ''}</div>`;
      html += `<p>${lettreData.recruiterName || 'Madame, Monsieur'},</p>`;
      if (lettreData.introduction) html += `<p>${lettreData.introduction}</p>`;
      if (lettreData.paragraph1) html += `<p>${lettreData.paragraph1}</p>`;
      if (lettreData.paragraph2) html += `<p>${lettreData.paragraph2}</p>`;
      if (lettreData.paragraph3) html += `<p>${lettreData.paragraph3}</p>`;
      if (lettreData.conclusion) html += `<p>${lettreData.conclusion}</p>`;
      html += `<p>Dans l'attente de votre retour, je vous prie d'agréer l'expression de mes salutations distinguées.</p>`;
      html += `<div class="signature">${lettreData.senderName || 'Votre Nom'}</div></body></html>`;
      return html;
    }
  };

  const downloadWord = () => {
    const content = generateWordContent();
    const blob = new Blob(['\\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    let filename = 'Document';
    if (type === 'cv') filename = 'CV';
    if (type === 'lettre') filename = 'Lettre_Motivation';
    if (type === 'attestation') filename = 'Attestation';
    if (type === 'resiliation') filename = 'Resiliation';
    
    link.download = `${filename}_SWEETO-DOCS.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };
"""
    content = content.replace(match.group(0), new_modal)

# 2. Update render of DownloadModal in App.jsx
modal_render = """<DownloadModal 
        isOpen={showDownloadModal} 
        onClose={() => { 
          setShowDownloadModal(false); 
          if (currentUser) { 
            const subData = JSON.parse(localStorage.getItem(`sub_${currentUser.email}`) || '{}'); 
            const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0'); 
            setHasAccess((subData.expiresAt && new Date(subData.expiresAt) > new Date()) || docCredit > 0); 
          } 
        }} 
        type={page === 'home' || page === 'library' ? 'premium' : page} 
        cvData={cvData} 
        lettreData={lettreData} 
        attestationData={attestationData}
        resiliationData={resiliationData}
        template={selectedTemplate} 
        isDark={isDark} 
        hasAccess={hasAccess} 
        onPaymentSuccess={handlePaymentSuccess} 
        currentUser={currentUser} 
        onConsumeCredit={consumeCredit} 
      />"""

content = re.sub(r'<DownloadModal\s+isOpen=\{showDownloadModal\}[^>]*/>', modal_render, content, flags=re.DOTALL)

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
