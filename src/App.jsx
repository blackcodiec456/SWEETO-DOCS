import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OnboardingTour from './components/OnboardingTour';
import AttestationForm from './components/AttestationForm';
import ResiliationForm from './components/ResiliationForm';
import FactureForm from './components/FactureForm';
import AdvancedInvoiceBuilder from './components/AdvancedInvoiceBuilder';
import AICompanion from './components/AICompanion';
import AITrigger from './components/AITrigger';
import ImportModal from './components/ImportModal';
import ContratBailForm from './components/ContratBailForm';
import ContratTravailForm from './components/ContratTravailForm';
import StatutsSocieteForm from './components/StatutsSocieteForm';
import QuittanceForm from './components/QuittanceForm';
import PaieForm from './components/PaieForm';
import { supabase } from './lib/supabase';

const cvTemplates = [
  { id: 1, name: 'Classique Abidjan', primary: '#1e40af', secondary: '#f1f5f9', accent: '#3b82f6', layout: 'sidebar-left', isPro: false },
  { id: 2, name: 'Moderne Cocody', primary: '#1e3a8a', secondary: '#ffffff', accent: '#60a5fa', layout: 'top-header', isPro: false },
  { id: 3, name: 'Élégant Plateau', primary: '#172554', secondary: '#fef3c7', accent: '#2563eb', layout: 'sidebar-right', isPro: true },
  { id: 4, name: 'Professionnel Yopougon', primary: '#1e293b', secondary: '#f8fafc', accent: '#3b82f6', layout: 'two-column', isPro: true },
  { id: 5, name: 'Créatif Treichville', primary: '#1e3a8a', secondary: '#faf5ff', accent: '#60a5fa', layout: 'sidebar-left', isPro: true },
  { id: 6, name: 'Minimaliste Marcory', primary: '#0f172a', secondary: '#ffffff', accent: '#2563eb', layout: 'top-header', isPro: true },
  { id: 7, name: 'Dynamique Bouaké', primary: '#1e40af', secondary: '#fef2f2', accent: '#3b82f6', layout: 'sidebar-right', isPro: true },
  { id: 8, name: 'Corporate Riviera', primary: '#1e3a8a', secondary: '#f0f9ff', accent: '#60a5fa', layout: 'two-column', isPro: true },
  { id: 9, name: 'Premium Angré', primary: '#172554', secondary: '#fffbeb', accent: '#2563eb', layout: 'sidebar-left', isPro: true },
  { id: 10, name: 'Start-up Solibra', primary: '#1e3a8a', secondary: '#ecfdf5', accent: '#3b82f6', layout: 'top-header', isPro: true },
  { id: 11, name: 'Exécutif Zone 4', primary: '#0f172a', secondary: '#fafafa', accent: '#2563eb', layout: 'sidebar-right', isPro: true },
  { id: 12, name: 'Académique Cocody', primary: '#1e40af', secondary: '#eff6ff', accent: '#60a5fa', layout: 'two-column', isPro: true },
  { id: 13, name: 'Artistique Adjame', primary: '#1e3a8a', secondary: '#fdf2f8', accent: '#3b82f6', layout: 'sidebar-left', isPro: true },
  { id: 14, name: 'Tech Abobo', primary: '#172554', secondary: '#d1fae5', accent: '#60a5fa', layout: 'top-header', isPro: true },
  { id: 15, name: 'International II', primary: '#1e293b', secondary: '#eef2ff', accent: '#2563eb', layout: 'sidebar-right', isPro: true },
  { id: 16, name: 'Médical CHU', primary: '#1e40af', secondary: '#ecfeff', accent: '#3b82f6', layout: 'two-column', isPro: true },
  { id: 17, name: 'Juridique Plateau', primary: '#1e3a8a', secondary: '#f4f4f5', accent: '#60a5fa', layout: 'sidebar-left', isPro: true },
  { id: 18, name: 'Commercial Adjamé', primary: '#172554', secondary: '#fff7ed', accent: '#2563eb', layout: 'top-header', isPro: true },
  { id: 19, name: 'Ingénieur INPHB', primary: '#1e40af', secondary: '#dbeafe', accent: '#3b82f6', layout: 'sidebar-right', isPro: true },
  { id: 20, name: 'Marketing Riviera', primary: '#1e3a8a', secondary: '#fae8ff', accent: '#60a5fa', layout: 'two-column', isPro: true },
  { id: 21, name: 'Logistique Vridi', primary: '#172554', secondary: '#fef9c3', accent: '#2563eb', layout: 'sidebar-left', isPro: true },
  { id: 22, name: 'RH Cocody', primary: '#1e40af', secondary: '#dcfce7', accent: '#3b82f6', layout: 'top-header', isPro: true },
  { id: 23, name: 'Finance Plateau', primary: '#0f172a', secondary: '#f9fafb', accent: '#60a5fa', layout: 'sidebar-right', isPro: true },
  { id: 24, name: 'Hôtellerie Assinie', primary: '#1e3a8a', secondary: '#ffedd5', accent: '#2563eb', layout: 'two-column', isPro: true },
  { id: 25, name: 'Éducation Yopougon', primary: '#1e40af', secondary: '#f3e8ff', accent: '#3b82f6', layout: 'sidebar-left', isPro: true },
  { id: 26, name: 'Industriel Yamoussoukro', primary: '#172554', secondary: '#e0f2fe', accent: '#60a5fa', layout: 'top-header', isPro: true },
  { id: 27, name: 'Consultant II', primary: '#1e3a8a', secondary: '#faf5ff', accent: '#2563eb', layout: 'sidebar-right', isPro: true },
  { id: 28, name: 'Digital Marcory', primary: '#1e40af', secondary: '#d1fae5', accent: '#3b82f6', layout: 'two-column', isPro: true },
  { id: 29, name: 'Premium Golfe', primary: '#172554', secondary: '#fef3c7', accent: '#60a5fa', layout: 'sidebar-left', isPro: true },
  { id: 30, name: 'Excellence Cocody', primary: '#0f172a', secondary: '#ffffff', accent: '#2563eb', layout: 'top-header', isPro: true },
];


  
  
  const bailTemplates = [
    { id: 'bail-1', name: 'Bail d\'Habitation (Simple)', style: 'Classique', primary: '#047857', isPro: false },
    { id: 'bail-2', name: 'Bail Commercial', style: 'Juridique', primary: '#064e3b', isPro: true }
  ];
  const travailTemplates = [
    { id: 'trav-1', name: 'Contrat de Travail Standard', style: 'Classique', primary: '#b91c1c', isPro: false },
    { id: 'trav-2', name: 'Contrat de Travail (Cadre)', style: 'Juridique', primary: '#7f1d1d', isPro: true }
  ];
  const statutsTemplates = [
    { id: 'stat-1', name: 'Statuts SARL / SUARL', style: 'OHADA', primary: '#4338ca', isPro: true }
  ];

  const factureTemplates = [
    { id: 'fac-1', name: 'Standard (PME)', style: 'Classique', primary: '#3b82f6', isPro: false },
    { id: 'fac-2', name: 'Design Pro', style: 'Moderne', primary: '#0f172a', isPro: true }
  ];

  const attestationTemplates = [
    { id: 'att-1', name: 'Attestation d\'Hébergement', style: 'Classique', primary: '#1e40af', isPro: false },
    { id: 'att-2', name: 'Attestation de Travail', style: 'Professionnel', primary: '#0f172a', isPro: true }
  ];
  const resiliationTemplates = [
    { id: 'res-1', name: 'Résiliation Standard', style: 'Simple', primary: '#1e3a8a', isPro: false },
    { id: 'res-2', name: 'Abonnement (Internet/TV)', style: 'Moderne', primary: '#172554', isPro: true }
  ];

  const quittanceTemplates = [
    { id: 'quit-1', name: 'Quittance Standard', style: 'Classique', primary: '#16a34a', isPro: false },
    { id: 'quit-2', name: 'Quittance Premium', style: 'Professionnel', primary: '#0f172a', isPro: true }
  ];
  const paieTemplates = [
    { id: 'paie-1', name: 'Fiche de Paie Standard', style: 'Classique', primary: '#0284c7', isPro: true },
    { id: 'paie-2', name: 'Bulletin Officiel', style: 'Strict', primary: '#0f172a', isPro: true }
  ];

  const lettreTemplates = [
  { id: 1, name: 'Formelle Classique', primary: '#1e40af', style: 'formal', isPro: false },
  { id: 2, name: 'Moderne Dynamique', primary: '#1e3a8a', style: 'modern', isPro: false },
  { id: 3, name: 'Élégante Premium', primary: '#172554', style: 'elegant', isPro: true },
  { id: 4, name: 'Spontanée Créative', primary: '#1e3a8a', style: 'creative', isPro: true },
  { id: 5, name: 'Administrative', primary: '#0f172a', style: 'formal', isPro: true },
  { id: 6, name: 'Académique', primary: '#1e40af', style: 'academic', isPro: true },
  { id: 7, name: 'Motivée Jeune', primary: '#2563eb', style: 'modern', isPro: true },
  { id: 8, name: 'Expérimentée', primary: '#172554', style: 'formal', isPro: true },
  { id: 9, name: 'Stage Étudiant', primary: '#1e3a8a', style: 'academic', isPro: true },
  { id: 10, name: 'Reconversion', primary: '#1e40af', style: 'modern', isPro: true },
  { id: 11, name: 'Candidature Spontanée', primary: '#0f172a', style: 'creative', isPro: true },
  { id: 12, name: 'Réponse Annonce', primary: '#172554', style: 'formal', isPro: true },
];

const TemplatePreview = ({ template, type = 'cv', size = 'md' }) => {
  const sizeClasses = { sm: 'w-full h-48 text-[4px]', md: 'w-full h-64 text-[6px]', lg: 'w-full h-96 text-[8px]' };
  
  if (type === 'cv') {
    if (template.layout === 'sidebar-left') {
      return (
        <div className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm leading-tight`} style={{ background: template.secondary }}>
          <div className="flex h-full">
            <div className="w-1/3 p-3 flex flex-col gap-3" style={{ background: template.primary, color: 'rgba(255,255,255,0.8)' }}>
              <div className="w-10 h-10 rounded-full mx-auto bg-white/20 mb-1" style={{ border: `2px solid ${template.accent}`}}></div>
              <div>
                <div className="font-bold mb-1 uppercase opacity-90">Contact</div>
                <div className="h-0.5 w-full bg-white/30 mb-1.5"></div>
                <div className="h-1 w-full bg-white/40 rounded mb-1"></div>
                <div className="h-1 w-5/6 bg-white/40 rounded mb-1"></div>
                <div className="h-1 w-4/6 bg-white/40 rounded"></div>
              </div>
              <div>
                <div className="font-bold mb-1 uppercase opacity-90">Compétences</div>
                <div className="h-0.5 w-full bg-white/30 mb-1.5"></div>
                <div className="flex flex-wrap gap-1">
                  <div className="h-2 w-8 bg-white/20 rounded"></div>
                  <div className="h-2 w-6 bg-white/20 rounded"></div>
                  <div className="h-2 w-10 bg-white/20 rounded"></div>
                  <div className="h-2 w-7 bg-white/20 rounded"></div>
                </div>
              </div>
            </div>
            <div className="flex-1 p-3 flex flex-col gap-3" style={{ background: template.secondary }}>
              <div>
                <div className="h-2.5 w-3/4 rounded mb-1" style={{ background: template.primary }}></div>
                <div className="h-1.5 w-1/2 rounded opacity-80" style={{ background: template.accent }}></div>
              </div>
              <div>
                <div className="font-bold mb-1 uppercase text-gray-700" style={{ color: template.primary }}>Profil</div>
                <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
                <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
                <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
                <div className="h-1 w-2/3 bg-gray-400 rounded"></div>
              </div>
              <div>
                <div className="font-bold mb-1 uppercase text-gray-700" style={{ color: template.primary }}>Expériences</div>
                <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
                <div className="mb-2">
                  <div className="h-1.5 w-1/2 bg-gray-700 rounded mb-0.5"></div>
                  <div className="h-1 w-1/3 bg-gray-400 rounded mb-1"></div>
                  <div className="h-1 w-full bg-gray-300 rounded mb-0.5"></div>
                  <div className="h-1 w-5/6 bg-gray-300 rounded"></div>
                </div>
                <div>
                  <div className="h-1.5 w-1/2 bg-gray-700 rounded mb-0.5"></div>
                  <div className="h-1 w-1/3 bg-gray-400 rounded mb-1"></div>
                  <div className="h-1 w-full bg-gray-300 rounded mb-0.5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (template.layout === 'sidebar-right') {
      return (
        <div className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm leading-tight`} style={{ background: template.secondary }}>
          <div className="flex h-full">
            <div className="flex-1 p-3 flex flex-col gap-3" style={{ background: template.secondary }}>
              <div>
                <div className="h-2.5 w-3/4 rounded mb-1" style={{ background: template.primary }}></div>
                <div className="h-1.5 w-1/2 rounded opacity-80" style={{ background: template.accent }}></div>
              </div>
              <div>
                <div className="font-bold mb-1 uppercase text-gray-700" style={{ color: template.primary }}>Profil</div>
                <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
                <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
                <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
                <div className="h-1 w-2/3 bg-gray-400 rounded"></div>
              </div>
              <div>
                <div className="font-bold mb-1 uppercase text-gray-700" style={{ color: template.primary }}>Expériences</div>
                <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
                <div className="mb-2">
                  <div className="h-1.5 w-1/2 bg-gray-700 rounded mb-0.5"></div>
                  <div className="h-1 w-1/3 bg-gray-400 rounded mb-1"></div>
                  <div className="h-1 w-full bg-gray-300 rounded mb-0.5"></div>
                  <div className="h-1 w-5/6 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
            <div className="w-1/3 p-3 flex flex-col gap-3" style={{ background: template.primary, color: 'rgba(255,255,255,0.8)' }}>
              <div className="w-10 h-10 rounded-full mx-auto bg-white/20 mb-1" style={{ border: `2px solid ${template.accent}`}}></div>
              <div>
                <div className="font-bold mb-1 uppercase opacity-90">Contact</div>
                <div className="h-0.5 w-full bg-white/30 mb-1.5"></div>
                <div className="h-1 w-full bg-white/40 rounded mb-1"></div>
                <div className="h-1 w-5/6 bg-white/40 rounded mb-1"></div>
                <div className="h-1 w-4/6 bg-white/40 rounded"></div>
              </div>
              <div>
                <div className="font-bold mb-1 uppercase opacity-90">Skills</div>
                <div className="h-0.5 w-full bg-white/30 mb-1.5"></div>
                <div className="flex flex-wrap gap-1">
                  <div className="h-2 w-8 bg-white/20 rounded"></div>
                  <div className="h-2 w-6 bg-white/20 rounded"></div>
                  <div className="h-2 w-10 bg-white/20 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (template.layout === 'two-column') {
      return (
        <div className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm p-3 flex flex-col gap-3`} style={{ background: template.secondary }}>
          <div className="text-center">
            <div className="h-2.5 w-1/2 rounded mb-1 mx-auto" style={{ background: template.primary }}></div>
            <div className="h-1.5 w-1/3 rounded mx-auto opacity-80" style={{ background: template.accent }}></div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1 flex flex-col gap-3">
              <div>
                <div className="font-bold mb-1 uppercase" style={{ color: template.primary }}>Profil</div>
                <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
                <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
                <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
                <div className="h-1 w-2/3 bg-gray-400 rounded"></div>
              </div>
              <div>
                <div className="font-bold mb-1 uppercase" style={{ color: template.primary }}>Contact</div>
                <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
                <div className="h-1 w-5/6 bg-gray-400 rounded mb-1"></div>
                <div className="h-1 w-4/6 bg-gray-400 rounded"></div>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-3">
              <div>
                <div className="font-bold mb-1 uppercase" style={{ color: template.primary }}>Expériences</div>
                <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
                <div className="mb-2">
                  <div className="h-1.5 w-3/4 bg-gray-700 rounded mb-0.5"></div>
                  <div className="h-1 w-1/2 bg-gray-400 rounded mb-1"></div>
                  <div className="h-1 w-full bg-gray-300 rounded mb-0.5"></div>
                  <div className="h-1 w-5/6 bg-gray-300 rounded"></div>
                </div>
                <div>
                  <div className="h-1.5 w-3/4 bg-gray-700 rounded mb-0.5"></div>
                  <div className="h-1 w-1/2 bg-gray-400 rounded mb-1"></div>
                  <div className="h-1 w-full bg-gray-300 rounded mb-0.5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm`} style={{ background: template.secondary }}>
        <div className="p-3 text-center" style={{ background: template.primary, color: 'white' }}>
          <div className="h-2.5 w-1/2 rounded mx-auto mb-1 bg-white/90"></div>
          <div className="h-1.5 w-1/3 rounded mx-auto bg-white/60"></div>
        </div>
        <div className="p-3 flex flex-col gap-3">
          <div>
            <div className="font-bold mb-1 uppercase" style={{ color: template.primary }}>Profil</div>
            <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
            <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
            <div className="h-1 w-full bg-gray-400 rounded mb-1"></div>
            <div className="h-1 w-2/3 bg-gray-400 rounded"></div>
          </div>
          <div>
            <div className="font-bold mb-1 uppercase" style={{ color: template.primary }}>Expériences</div>
            <div className="h-0.5 w-full bg-gray-200 mb-1.5"></div>
            <div className="mb-2">
              <div className="h-1.5 w-1/2 bg-gray-700 rounded mb-0.5"></div>
              <div className="h-1 w-1/3 bg-gray-400 rounded mb-1"></div>
              <div className="h-1 w-full bg-gray-300 rounded mb-0.5"></div>
              <div className="h-1 w-5/6 bg-gray-300 rounded"></div>
            </div>
            <div>
              <div className="h-1.5 w-1/2 bg-gray-700 rounded mb-0.5"></div>
              <div className="h-1 w-1/3 bg-gray-400 rounded mb-1"></div>
              <div className="h-1 w-full bg-gray-300 rounded mb-0.5"></div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (type === 'facture') {
    return (
      <div className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm bg-white p-3 flex flex-col`} style={{ color: '#1e293b' }}>
        <div className="flex justify-between border-b pb-2 mb-2" style={{ borderColor: template.primary }}>
          <div className="flex flex-col gap-1">
            <div className="h-2 w-12 rounded" style={{ background: template.primary }}></div>
            <div className="h-1 w-8 rounded bg-gray-400"></div>
          </div>
          <div className="h-3 w-12 rounded bg-gray-200"></div>
        </div>
        <div className="flex flex-col gap-1 mb-2">
          <div className="h-1.5 w-16 rounded bg-gray-500"></div>
          <div className="h-1 w-12 rounded bg-gray-400"></div>
        </div>
        <div className="flex-1 border border-gray-100 rounded bg-gray-50 flex flex-col p-1 gap-1">
          <div className="h-1.5 w-full bg-white rounded"></div>
          <div className="h-1 w-full bg-white rounded"></div>
          <div className="h-1 w-full bg-white rounded"></div>
        </div>
        <div className="flex justify-end mt-2 pt-2 border-t border-gray-100">
          <div className="h-2 w-12 rounded" style={{ background: template.accent }}></div>
        </div>
      </div>
    );
  }
  return (
    <div className={`${sizeClasses[size]} rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm p-4 flex flex-col gap-4`} style={{ background: '#ffffff' }}>
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1 w-1/2">
          <div className="h-2 w-3/4 rounded" style={{ background: template.primary }}></div>
          <div className="h-1.5 w-1/2 rounded bg-gray-400"></div>
          <div className="h-1.5 w-2/3 rounded bg-gray-400"></div>
        </div>
        <div className="flex flex-col gap-1 w-1/3 text-right items-end">
          <div className="h-1.5 w-full rounded bg-gray-400"></div>
          <div className="h-1.5 w-3/4 rounded bg-gray-400"></div>
        </div>
      </div>
      <div>
        <div className="h-1.5 w-1/3 rounded bg-gray-500 mb-1"></div>
        <div className="h-1.5 w-1/4 rounded bg-gray-400"></div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="h-1.5 w-full rounded bg-gray-300"></div>
        <div className="h-1.5 w-full rounded bg-gray-300"></div>
        <div className="h-1.5 w-11/12 rounded bg-gray-300"></div>
        <div className="h-1.5 w-full rounded bg-gray-300"></div>
        <div className="h-1.5 w-4/5 rounded bg-gray-300"></div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="h-1.5 w-full rounded bg-gray-300"></div>
        <div className="h-1.5 w-10/12 rounded bg-gray-300"></div>
        <div className="h-1.5 w-full rounded bg-gray-300"></div>
        <div className="h-1.5 w-1/2 rounded bg-gray-300"></div>
      </div>
      <div className="mt-auto self-end w-1/3 flex flex-col items-end gap-1">
        <div className="h-1.5 w-1/2 rounded bg-gray-500 mb-2"></div>
        <div className="h-3 w-16 rounded bg-blue-100/50 border border-blue-200"></div>
      </div>
    </div>
  );
};

const ThemeToggle = ({ isDark, onToggle }) => (
  <button onClick={onToggle} className={`relative w-14 h-8 rounded-full transition-all duration-300 flex items-center ${isDark ? 'bg-[#2a3142]' : 'bg-blue-200'}`}>
    <div className={`absolute w-6 h-6 rounded-full transition-all duration-300 flex items-center justify-center text-xs ${isDark ? 'translate-x-7 bg-[#1a1f2e] text-yellow-400' : 'translate-x-1 bg-white text-blue-600 shadow-md'}`}>
      {isDark ? '' : '☀️'}
    </div>
  </button>
);

// AUTH PAGE - FIXED VERSION
const AuthPage = ({ mode, onModeChange, onAuth, isDark, onBack, onToggleTheme }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const isLogin = mode === 'login';

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
    if (!formData.password) newErrors.password = 'Mot de passe requis';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 caractères';
    if (!isLogin) {
      if (!formData.name) newErrors.name = 'Nom requis';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
      if (!acceptTerms) newErrors.terms = 'Vous devez accepter les conditions';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });
        if (error) throw error;
        
        // Fetch profile
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', data.user.id).maybeSingle();
        
        setSuccessMessage('Connexion réussie !');
        setTimeout(() => {
          onAuth({ 
            id: data.user.id,
            email: data.user.email,
            name: profile?.name || data.user.email.split('@')[0],
            address: profile?.address || '',
            phone: profile?.phone || '',
            credits: profile?.credits || 10,
            isPro: profile?.is_pro || false
          });
        }, 800);

      } else {
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              name: formData.name
            }
          }
        });
        if (error) throw error;
        
        setSuccessMessage('Compte créé avec succès !');
        setTimeout(() => {
          onAuth({ 
            id: data.user.id,
            email: data.user.email,
            name: formData.name,
            credits: 10,
            isPro: false
          });
        }, 800);
      }
    } catch (error) {
      setErrors({ email: error.message || 'Une erreur est survenue.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) throw error;
    } catch (err) {
      setErrors({ submit: err.message || 'Erreur connexion Google' });
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-lg border transition outline-none ${isDark ? 'bg-[#0f1419] border-[#2a3142] text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-100'}`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-30 ${isDark ? 'bg-blue-900' : 'bg-blue-300'}`}></div>
        <div className={`absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-30 ${isDark ? 'bg-blue-800' : 'bg-sky-300'}`}></div>
      </div>

      {/* Theme toggle top right */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200'}`}
        >
          <div className="grid md:grid-cols-2">
            {/* Left Panel - Branding */}
            <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white"></div>
                <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white"></div>
              </div>
              <div className="relative">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden shadow-sm bg-white">
                    <img src="/logo.png" alt="Sweeto Docs Logo" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">SWEETO-DOCS</h1>
                    <p className="text-xs text-blue-100">Créateur de Documents</p>
                  </div>
                </div>
                <h2 className="text-4xl font-black leading-tight mb-4">
                  {isLogin ? 'Bon retour parmi nous ! 👋' : 'Rejoignez SWEETO-DOCS '}
                </h2>
                <p className="text-blue-100 text-lg leading-relaxed">
                  {isLogin
                    ? 'Continuez à créer vos documents professionnels avec nos 30+ templates de CV et 12 modèles de lettres.'
                    : 'Créez votre compte et accédez à tous nos outils : CV, lettres de motivation, aperçu en direct, export PDF et Word.'}
                </p>
              </div>
              <div className="relative space-y-3">
                {['30+ templates CV professionnels', '12 modèles de lettres', 'Export PDF & Word', 'Sauvegarde cloud'].map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div>
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Panel - Form */}
            <div className="p-8 md:p-12">
              <div className="flex items-center justify-between mb-8">
                <button onClick={onBack} className={`flex items-center gap-2 text-sm font-medium transition ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-blue-600'}`}>
                  ← Retour à l'accueil
                </button>
              </div>

              <div className="md:hidden mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden shadow-sm bg-white">
                    <img src="/logo.png" alt="Sweeto Docs Logo" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>SWEETO-DOCS</h1>
                  </div>
                </div>
              </div>

              <h2 className={`text-3xl font-black mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {isLogin ? 'Connexion' : 'Créer un compte'}
              </h2>
              <p className={`mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {isLogin ? 'Entrez vos identifiants pour continuer' : 'Remplissez le formulaire pour commencer'}
              </p>

              {successMessage && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <span className="text-green-600 font-medium">{successMessage}</span>
                </motion.div>
              )}

              {/* Social Login */}
              <button 
                onClick={handleGoogleLogin} 
                type="button" 
                className={`w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg border transition-all mb-6 ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] text-white hover:bg-[#2a3142]' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm'}`}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="font-semibold">Continuer avec Google</span>
              </button>

              <div className="relative mb-6">
                <div className={`absolute inset-0 flex items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-300'}`}>
                  <div className="w-full border-t"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className={`px-3 ${isDark ? 'bg-[#1a1f2e] text-gray-400' : 'bg-white text-gray-500'}`}>ou avec email</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Nom complet *</label>
                    <input type="text" placeholder="ex: Kouamé KONÉ" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
                    {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">⚠️ {errors.name}</p>}
                  </div>
                )}

                <div>
                  <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Adresse email *</label>
                  <input type="email" placeholder="ex: kouame.kone@gmail.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
                  {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">⚠️ {errors.email}</p>}
                </div>

                <div>
                  <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Mot de passe *</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} placeholder="Minimum 6 caractères" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className={`${inputClass} pr-12`} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">️ {errors.password}</p>}
                </div>

                {!isLogin && (
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Confirmer le mot de passe *</label>
                    <div className="relative">
                      <input type={showConfirmPassword ? 'text' : 'password'} placeholder="Retapez votre mot de passe" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} className={`${inputClass} pr-12`} />
                      <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {showConfirmPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">⚠️ {errors.confirmPassword}</p>}
                  </div>
                )}

                {isLogin && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Se souvenir de moi</span>
                    </label>
                    <button type="button" className="text-sm text-blue-600 hover:text-blue-700 font-medium">Mot de passe oublié ?</button>
                  </div>
                )}

                {!isLogin && (
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mt-1" />
                    <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      J'accepte les <span className="text-blue-600 font-medium hover:underline">conditions d'utilisation</span> et la <span className="text-blue-600 font-medium hover:underline">politique de confidentialité</span>
                    </span>
                  </label>
                )}
                {errors.terms && <p className="text-red-500 text-xs flex items-center gap-1">️ {errors.terms}</p>}

                <button type="submit" disabled={isLoading} className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                      Chargement...
                    </>
                  ) : (
                    isLogin ? 'Se connecter →' : 'Créer mon compte →'
                  )}
                </button>
              </form>

              <div className={`mt-6 text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {isLogin ? "Pas encore de compte ? " : "Déjà un compte ? "}
                <button type="button" onClick={() => { onModeChange(isLogin ? 'register' : 'login'); setErrors({}); setSuccessMessage(''); }} className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">
                  {isLogin ? 'S\'inscrire gratuitement' : 'Se connecter'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// CV Preview Modal
const CvPreviewModal = ({ isOpen, onClose, cvData, template, isDark }) => {
  if (!isOpen || !template) return null;
  const fullName = `${cvData.firstName} ${cvData.lastName}`.trim() || 'Votre Nom';
  const title = cvData.jobTitle || 'Poste visé';
  const email = cvData.email || 'email@exemple.com';
  const phone = cvData.phone || '+225 00 00 00 00 00';
  const address = [cvData.address, cvData.city].filter(Boolean).join(', ') || 'Abidjan, Côte d\'Ivoire';
  const profile = cvData.profile || 'Votre profil professionnel apparaîtra ici.';
  const skills = cvData.skills || 'Vos compétences apparaîtront ici.';
  const languages = cvData.languages || 'Vos langues apparaîtront ici.';
  const hobbies = cvData.hobbies || 'Vos loisirs apparaîtront ici.';

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-2xl max-w-4xl w-full my-8 ${isDark ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-2xl`}>
        <div className={`sticky top-0 flex items-center justify-between p-4 border-b ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200'} rounded-t-2xl`}>
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Aperçu du CV - {template.name}</h3>
          <button onClick={onClose} className={`p-2 rounded-lg transition ${isDark ? 'hover:bg-[#2a3142] text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="p-6 overflow-y-auto" style={{ maxHeight: '75vh' }}>
          <div className="bg-white shadow-xl rounded-lg overflow-hidden" style={{ minHeight: '700px' }}>
            {template.layout === 'sidebar-left' && (
              <div className="flex min-h-[700px]">
                <div className="w-1/3 p-6" style={{ background: template.primary, color: 'white' }}>
                  <div className="flex justify-center mb-4">
                    {cvData.photo ? <img src={cvData.photo} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white/30" /> : <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold" style={{ background: template.accent }}>{cvData.firstName?.[0] || 'U'}</div>}
                  </div>
                  <h3 className="text-center font-bold text-lg mb-1">{fullName}</h3>
                  <p className="text-center text-xs opacity-80 mb-4">{title}</p>
                  <div className="space-y-3 text-xs">
                    <div><div className="font-bold mb-1 uppercase tracking-wide" style={{ color: template.accent }}>Contact</div><div className="opacity-90">{email}</div><div className="opacity-90">{phone}</div><div className="opacity-90">{address}</div></div>
                    <div><div className="font-bold mb-1 uppercase tracking-wide" style={{ color: template.accent }}>Compétences</div><div className="opacity-90 whitespace-pre-line">{skills}</div></div>
                    <div><div className="font-bold mb-1 uppercase tracking-wide" style={{ color: template.accent }}>Langues</div><div className="opacity-90 whitespace-pre-line">{languages}</div></div>
                    <div><div className="font-bold mb-1 uppercase tracking-wide" style={{ color: template.accent }}>Loisirs</div><div className="opacity-90">{hobbies}</div></div>
                  </div>
                </div>
                <div className="flex-1 p-6">
                  <h4 className="text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: template.primary }}>Profil</h4>
                  <p className="text-xs text-gray-700 mb-4 whitespace-pre-line">{profile}</p>
                  <h4 className="text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: template.primary }}>Expériences</h4>
                  {cvData.experiences.map((exp, idx) => (<div key={exp.id} className="mb-3"><div className="text-xs font-bold text-gray-900">{exp.title || `Poste ${idx + 1}`}</div><div className="text-xs text-gray-600 italic">{exp.company}{exp.city ? ` • ${exp.city}` : ''}{exp.start ? ` • ${exp.start}` : ''}{exp.end ? ` - ${exp.end}` : ''}</div><p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p></div>))}
                  <h4 className="text-sm font-bold mb-2 mt-4 uppercase tracking-wide" style={{ color: template.primary }}>Formation</h4>
                  {cvData.formations.map((form, idx) => (<div key={form.id} className="mb-2"><div className="text-xs font-bold text-gray-900">{form.diploma || `Formation ${idx + 1}`}</div><div className="text-xs text-gray-600">{form.school}{form.city ? ` • ${form.city}` : ''}{form.year ? ` • ${form.year}` : ''}</div></div>))}
                </div>
              </div>
            )}
            {template.layout === 'sidebar-right' && (
              <div className="flex min-h-[700px]">
                <div className="flex-1 p-6">
                  <h4 className="text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: template.primary }}>Profil</h4>
                  <p className="text-xs text-gray-700 mb-4 whitespace-pre-line">{profile}</p>
                  <h4 className="text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: template.primary }}>Expériences</h4>
                  {cvData.experiences.map((exp, idx) => (<div key={exp.id} className="mb-3"><div className="text-xs font-bold text-gray-900">{exp.title || `Poste ${idx + 1}`}</div><div className="text-xs text-gray-600 italic">{exp.company}{exp.city ? ` • ${exp.city}` : ''}{exp.start ? ` • ${exp.start}` : ''}{exp.end ? ` - ${exp.end}` : ''}</div><p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p></div>))}
                  <h4 className="text-sm font-bold mb-2 mt-4 uppercase tracking-wide" style={{ color: template.primary }}>Formation</h4>
                  {cvData.formations.map((form, idx) => (<div key={form.id} className="mb-2"><div className="text-xs font-bold text-gray-900">{form.diploma || `Formation ${idx + 1}`}</div><div className="text-xs text-gray-600">{form.school}{form.city ? ` • ${form.city}` : ''}{form.year ? ` • ${form.year}` : ''}</div></div>))}
                </div>
                <div className="w-1/3 p-6" style={{ background: template.primary, color: 'white' }}>
                  <div className="flex justify-center mb-4">
                    {cvData.photo ? <img src={cvData.photo} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white/30" /> : <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold" style={{ background: template.accent }}>{cvData.firstName?.[0] || 'U'}</div>}
                  </div>
                  <h3 className="text-center font-bold text-lg mb-1">{fullName}</h3>
                  <p className="text-center text-xs opacity-80 mb-4">{title}</p>
                  <div className="space-y-3 text-xs">
                    <div><div className="font-bold mb-1 uppercase tracking-wide" style={{ color: template.accent }}>Contact</div><div className="opacity-90">{email}</div><div className="opacity-90">{phone}</div><div className="opacity-90">{address}</div></div>
                    <div><div className="font-bold mb-1 uppercase tracking-wide" style={{ color: template.accent }}>Compétences</div><div className="opacity-90 whitespace-pre-line">{skills}</div></div>
                    <div><div className="font-bold mb-1 uppercase tracking-wide" style={{ color: template.accent }}>Langues</div><div className="opacity-90 whitespace-pre-line">{languages}</div></div>
                  </div>
                </div>
              </div>
            )}
            {template.layout === 'top-header' && (
              <div className="min-h-[700px]">
                <div className="p-6 flex items-center gap-4" style={{ background: template.primary, color: 'white' }}>
                  {cvData.photo ? <img src={cvData.photo} alt="Profile" className="w-20 h-20 rounded-full object-cover border-4 border-white/30" /> : <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold" style={{ background: template.accent }}>{cvData.firstName?.[0] || 'U'}</div>}
                  <div><h3 className="font-bold text-xl">{fullName}</h3><p className="text-sm opacity-90">{title}</p><p className="text-xs opacity-75 mt-1">{email} • {phone} • {address}</p></div>
                </div>
                <div className="p-6">
                  <h4 className="text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: template.primary }}>Profil</h4>
                  <p className="text-xs text-gray-700 mb-4 whitespace-pre-line">{profile}</p>
                  <h4 className="text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: template.primary }}>Expériences</h4>
                  {cvData.experiences.map((exp, idx) => (<div key={exp.id} className="mb-3"><div className="text-xs font-bold text-gray-900">{exp.title || `Poste ${idx + 1}`}</div><div className="text-xs text-gray-600 italic">{exp.company}{exp.city ? ` • ${exp.city}` : ''}{exp.start ? ` • ${exp.start}` : ''}{exp.end ? ` - ${exp.end}` : ''}</div><p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p></div>))}
                  <h4 className="text-sm font-bold mb-2 mt-4 uppercase tracking-wide" style={{ color: template.primary }}>Formation</h4>
                  {cvData.formations.map((form, idx) => (<div key={form.id} className="mb-2"><div className="text-xs font-bold text-gray-900">{form.diploma || `Formation ${idx + 1}`}</div><div className="text-xs text-gray-600">{form.school}{form.city ? ` • ${form.city}` : ''}{form.year ? ` • ${form.year}` : ''}</div></div>))}
                  <h4 className="text-sm font-bold mb-2 mt-4 uppercase tracking-wide" style={{ color: template.primary }}>Compétences</h4>
                  <p className="text-xs text-gray-700 whitespace-pre-line">{skills}</p>
                  <h4 className="text-sm font-bold mb-2 mt-4 uppercase tracking-wide" style={{ color: template.primary }}>Langues</h4>
                  <p className="text-xs text-gray-700 whitespace-pre-line">{languages}</p>
                  <h4 className="text-sm font-bold mb-2 mt-4 uppercase tracking-wide" style={{ color: template.primary }}>Loisirs</h4>
                  <p className="text-xs text-gray-700">{hobbies}</p>
                </div>
              </div>
            )}
            {template.layout === 'two-column' && (
              <div className="min-h-[700px] p-6">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b-2" style={{ borderColor: template.primary }}>
                  {cvData.photo ? <img src={cvData.photo} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2" style={{ borderColor: template.primary }} /> : <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold" style={{ background: template.accent, color: 'white' }}>{cvData.firstName?.[0] || 'U'}</div>}
                  <div><h3 className="font-bold text-lg" style={{ color: template.primary }}>{fullName}</h3><p className="text-xs text-gray-600">{title}</p><p className="text-xs text-gray-500 mt-1">{email} • {phone}</p></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-bold mb-2 uppercase tracking-wide" style={{ color: template.accent }}>Profil</h4>
                    <p className="text-xs text-gray-700 mb-3 whitespace-pre-line">{profile}</p>
                    <h4 className="text-xs font-bold mb-2 uppercase tracking-wide" style={{ color: template.accent }}>Expériences</h4>
                    {cvData.experiences.map((exp, idx) => (<div key={exp.id} className="mb-3"><div className="text-xs font-bold text-gray-900">{exp.title || `Poste ${idx + 1}`}</div><div className="text-xs text-gray-600 italic">{exp.company}{exp.city ? ` • ${exp.city}` : ''}{exp.start ? ` • ${exp.start}` : ''}{exp.end ? ` - ${exp.end}` : ''}</div><p className="text-xs text-gray-700 mt-1 whitespace-pre-line">{exp.description}</p></div>))}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold mb-2 uppercase tracking-wide" style={{ color: template.accent }}>Formation</h4>
                    {cvData.formations.map((form, idx) => (<div key={form.id} className="mb-2"><div className="text-xs font-bold text-gray-900">{form.diploma || `Formation ${idx + 1}`}</div><div className="text-xs text-gray-600">{form.school}{form.city ? ` • ${form.city}` : ''}{form.year ? ` • ${form.year}` : ''}</div></div>))}
                    <h4 className="text-xs font-bold mb-2 mt-3 uppercase tracking-wide" style={{ color: template.accent }}>Compétences</h4>
                    <p className="text-xs text-gray-700 whitespace-pre-line">{skills}</p>
                    <h4 className="text-xs font-bold mb-2 mt-3 uppercase tracking-wide" style={{ color: template.accent }}>Langues</h4>
                    <p className="text-xs text-gray-700 whitespace-pre-line">{languages}</p>
                    <h4 className="text-xs font-bold mb-2 mt-3 uppercase tracking-wide" style={{ color: template.accent }}>Contact</h4>
                    <p className="text-xs text-gray-700">{email}</p><p className="text-xs text-gray-700">{phone}</p><p className="text-xs text-gray-700">{address}</p>
                    <h4 className="text-xs font-bold mb-2 mt-3 uppercase tracking-wide" style={{ color: template.accent }}>Loisirs</h4>
                    <p className="text-xs text-gray-700">{hobbies}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const LettrePreviewModal = ({ isOpen, onClose, lettreData, template, isDark }) => {
  if (!isOpen || !template) return null;
  const fullName = lettreData.senderName || 'Votre Nom Complet';
  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-2xl max-w-3xl w-full my-8 ${isDark ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-2xl`}>
        <div className={`sticky top-0 flex items-center justify-between p-4 border-b ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200'} rounded-t-2xl`}>
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Aperçu - Lettre de Motivation</h3>
          <button onClick={onClose} className={`p-2 rounded-lg transition ${isDark ? 'hover:bg-[#2a3142] text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="p-6 overflow-y-auto" style={{ maxHeight: '75vh' }}>
          <div className="bg-white shadow-xl rounded-lg p-12 text-gray-900" style={{ minHeight: '800px' }}>
            <div className="flex justify-between items-start mb-8">
              <div><h2 className="font-bold text-lg" style={{ color: template.primary }}>{fullName}</h2><p className="text-sm text-gray-700">{lettreData.senderAddress || ''}</p><p className="text-sm text-gray-700">{lettreData.senderCity || ''}</p><p className="text-sm text-gray-700">{lettreData.senderPhone || ''}</p><p className="text-sm text-gray-700">{lettreData.senderEmail || ''}</p></div>
              <div className="text-right text-sm text-gray-700"><p>{lettreData.senderCity || ''}, le {today}</p></div>
            </div>
            <div className="mb-8"><p className="text-sm font-semibold" style={{ color: template.primary }}>{lettreData.recruiterName || 'À l\'attention du Responsable'}</p><p className="text-sm text-gray-700">{lettreData.companyName || ''}</p><p className="text-sm text-gray-700">{lettreData.companyAddress || ''}</p><p className="text-sm text-gray-700">{lettreData.companyCity || ''}</p></div>
            <div className="mb-6"><p className="text-sm font-bold">Objet : <span style={{ color: template.primary }}>{lettreData.letterSubject || ''}</span></p></div>
            <div className="space-y-4 text-sm leading-relaxed text-gray-800">
              <p>{lettreData.recruiterName || 'Madame, Monsieur'},</p>
              <p className="whitespace-pre-line">{lettreData.introduction || 'Suite à votre annonce parue sur le site de votre entreprise...'}</p>
              <p className="whitespace-pre-line">{lettreData.paragraph1 || 'Au cours de mes années d\'expérience...'}</p>
              <p className="whitespace-pre-line">{lettreData.paragraph2 || 'Votre entreprise est reconnue pour...'}</p>
              {lettreData.paragraph3 && <p className="whitespace-pre-line">{lettreData.paragraph3}</p>}
              <p className="whitespace-pre-line">{lettreData.conclusion || 'Disponible immédiatement...'}</p>
              <p className="mt-6">Dans l'attente de votre retour, je vous prie d'agréer l'expression de mes salutations distinguées.</p>
            </div>
            <div className="mt-12 text-right"><p className="font-semibold" style={{ color: template.primary }}>{fullName}</p></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const DownloadModal = ({ isOpen, onClose, type, cvData, lettreData, attestationData, resiliationData, factureData, quittanceData, paieData, bailData, travailData, statutsData, template, isDark, hasAccess, onPaymentSuccess, currentUser, onConsumeCredit }) => {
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
    } else if (type === 'facture') {
      const items = factureData.items || [];
      const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.quantity) * parseFloat(item.price) || 0), 0);
      const tva = factureData.applyTVA === 'oui' ? subtotal * 0.18 : 0;
      const total = subtotal + tva;
      const today = factureData.date ? new Date(factureData.date).toLocaleDateString('fr-FR') : new Date().toLocaleDateString('fr-FR');
      
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Facture</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#1e293b;}h1{color:${template.primary};font-size:28px;text-transform:uppercase;}.header{display:flex;justify-content:space-between;border-bottom:3px solid ${template.primary};padding-bottom:20px;margin-bottom:30px;}.client{margin-left:40%;padding:20px;background:#f8fafc;border:1px solid #e2e8f0;margin-bottom:30px;}table{width:100%;border-collapse:collapse;margin-bottom:30px;}th{background:${template.primary};color:white;padding:10px;text-align:left;}td{padding:10px;border-bottom:1px solid #e2e8f0;}.totals{margin-left:50%;} .totals table td{border-bottom:none;padding:5px 10px;}.total-final{font-weight:bold;font-size:18px;border-top:2px solid ${template.primary} !important;color:${template.primary};}</style></head><body>`;
      
      html += `<div class="header"><div><h1>${factureData.invoiceType || 'Facture'}</h1><p><strong>N° :</strong> ${factureData.invoiceNumber || 'Brouillon'}<br><strong>Date :</strong> ${today}</p></div><div style="text-align:right;"><h2>${factureData.senderName || 'Votre Entreprise'}</h2><p>${factureData.senderAddress || ''}<br>${factureData.senderContact || ''}<br>${factureData.senderId || ''}</p></div></div>`;
      html += `<div class="client"><p style="font-weight:bold;font-size:12px;color:#64748b;text-transform:uppercase;">À L'ATTENTION DE :</p><h3 style="margin:5px 0;">${factureData.recipientName || 'Nom du Client'}</h3><p style="margin:0;">${factureData.recipientAddress || ''}</p></div>`;
      html += `<table><thead><tr><th>Désignation</th><th style="text-align:center;">Qté</th><th style="text-align:right;">Prix Unitaire</th><th style="text-align:right;">Total</th></tr></thead><tbody>`;
      items.forEach(item => {
         const rowTotal = (parseFloat(item.quantity) * parseFloat(item.price) || 0);
         html += `<tr><td>${item.description || ''}</td><td style="text-align:center;">${item.quantity || 0}</td><td style="text-align:right;">${(item.price || 0).toLocaleString('fr-FR')}</td><td style="text-align:right;">${rowTotal.toLocaleString('fr-FR')}</td></tr>`;
      });
      html += `</tbody></table>`;
      html += `<div class="totals"><table style="width:100%;">`;
      html += `<tr><td>Sous-total</td><td style="text-align:right;">${subtotal.toLocaleString('fr-FR')} FCFA</td></tr>`;
      if (factureData.applyTVA === 'oui') {
         html += `<tr><td>TVA (18%)</td><td style="text-align:right;">${tva.toLocaleString('fr-FR')} FCFA</td></tr>`;
      }
      html += `<tr><td class="total-final">TOTAL</td><td class="total-final" style="text-align:right;">${total.toLocaleString('fr-FR')} FCFA</td></tr>`;
      html += `</table></div>`;
      if (factureData.signature) {
         html += `<div style="text-align:right; margin-top:30px;"><p style="font-weight:bold; margin-bottom:10px;">Signature & Cachet</p><img src="${factureData.signature}" style="max-height:100px; max-width:200px;" /></div>`;
      }
      html += `<p style="text-align:center;color:#64748b;font-size:12px;margin-top:50px;border-top:1px solid #e2e8f0;padding-top:20px;">Merci de votre confiance.</p></body></html>`;
      return html;
    } else if (type === 'bail') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Contrat de Bail</title><style>body{font-family:"Times New Roman",serif;padding:60px;color:#000;line-height:1.6;}h1{text-align:center;text-decoration:underline;margin-bottom:40px;font-size:24px;}h2{font-size:18px;margin-top:30px;text-decoration:underline;}p{margin-bottom:15px;text-align:justify;}</style></head><body>`;
      html += `<h1>CONTRAT DE BAIL À USAGE D'HABITATION</h1>`;
      html += `<p><strong>ENTRE LES SOUSSIGNÉS :</strong></p>`;
      html += `<p><strong>M/Mme ${bailData.bailleurName || '__________________'}</strong>, titulaire de la pièce d'identité n° ${bailData.bailleurId || '__________________'}, ci-après dénommé(e) <strong>"LE BAILLEUR"</strong>, d'une part,</p>`;
      html += `<p>ET</p>`;
      html += `<p><strong>M/Mme ${bailData.preneurName || '__________________'}</strong>, titulaire de la pièce d'identité n° ${bailData.preneurId || '__________________'}, ci-après dénommé(e) <strong>"LE PRENEUR"</strong>, d'autre part.</p>`;
      html += `<h2>ARTICLE 1 : DESIGNATION DES LOCAUX</h2>`;
      html += `<p>Le Bailleur donne en location au Preneur les locaux sis à ${bailData.locationAddress || '__________________'}, consitant en : ${bailData.description || '__________________'}.</p>`;
      html += `<h2>ARTICLE 2 : LOYER ET CAUTIONS</h2>`;
      html += `<p>Le loyer mensuel est fixé à la somme de <strong>${bailData.loyer || '________'} FCFA</strong>.<br>Le Preneur verse à la signature les sommes suivantes :<br>- Caution : ${bailData.cautionMois || '_'} mois.<br>- Avance : ${bailData.avanceMois || '_'} mois.</p>`;
      html += `<h2>ARTICLE 3 : SIGNATURES</h2>`;
      html += `<p>Fait à ${bailData.city || '__________________'}, le ${bailData.date ? new Date(bailData.date).toLocaleDateString('fr-FR') : '__________________'}</p>`;
      html += `<table style="width:100%;margin-top:50px;"><tr><td style="text-align:left;"><strong>LE BAILLEUR</strong></td><td style="text-align:right;"><strong>LE PRENEUR</strong></td></tr></table>`;
      html += `</body></html>`;
      return html;
    } else if (type === 'travail') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Contrat de Travail</title><style>body{font-family:"Times New Roman",serif;padding:60px;color:#000;line-height:1.6;}h1{text-align:center;text-decoration:underline;margin-bottom:40px;font-size:24px;}h2{font-size:18px;margin-top:30px;text-decoration:underline;}p{margin-bottom:15px;text-align:justify;}</style></head><body>`;
      html += `<h1>CONTRAT DE TRAVAIL (${travailData.contractType || 'CDD'})</h1>`;
      html += `<p><strong>ENTRE :</strong></p>`;
      html += `<p>La société <strong>${travailData.companyName || '__________________'}</strong>, représentée par ${travailData.employerName || '__________________'}, ci-après dénommée <strong>"L'EMPLOYEUR"</strong>,</p>`;
      html += `<p>ET</p>`;
      html += `<p><strong>M/Mme ${travailData.employeeName || '__________________'}</strong>, titulaire de la pièce d'identité n° ${travailData.employeeId || '__________________'}, ci-après dénommé(e) <strong>"LE SALARIÉ"</strong>.</p>`;
      html += `<h2>ARTICLE 1 : ENGAGEMENT</h2>`;
      html += `<p>L'Employeur engage le Salarié en qualité de <strong>${travailData.jobTitle || '__________________'}</strong> à compter du ${travailData.startDate ? new Date(travailData.startDate).toLocaleDateString('fr-FR') : '__________________'}. ${travailData.contractType === 'CDD' ? `Ce contrat est conclu pour une durée de ${travailData.duration || '_'} mois.` : 'Ce contrat est conclu pour une durée indéterminée.'}</p>`;
      html += `<h2>ARTICLE 2 : RÉMUNÉRATION ET LIEU DE TRAVAIL</h2>`;
      html += `<p>Le Salarié percevra un salaire net mensuel de <strong>${travailData.salary || '________'} FCFA</strong>. Le lieu de travail est fixé à : ${travailData.location || '__________________'}.</p>`;
      html += `<table style="width:100%;margin-top:80px;"><tr><td style="text-align:left;"><strong>L'EMPLOYEUR</strong></td><td style="text-align:right;"><strong>LE SALARIÉ</strong></td></tr></table>`;
      html += `</body></html>`;
      return html;
    } else if (type === 'statuts') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Statuts de Société</title><style>body{font-family:"Times New Roman",serif;padding:60px;color:#000;line-height:1.6;}h1{text-align:center;text-decoration:underline;margin-bottom:40px;font-size:24px;}h2{font-size:18px;margin-top:30px;text-decoration:underline;}p{margin-bottom:15px;text-align:justify;}</style></head><body>`;
      html += `<h1>STATUTS DE LA SOCIÉTÉ ${statutsData.legalForm || 'SARL'} "${statutsData.companyName || '__________________'}"</h1>`;
      html += `<h2>ARTICLE 1 : FORME JURIDIQUE ET DÉNOMINATION</h2>`;
      html += `<p>Il est formé entre les propriétaires des parts sociales ci-après créées une société commerciale de forme <strong>${statutsData.legalForm || 'SARL'}</strong>, qui sera régie par l'Acte uniforme de l'OHADA. Elle prend la dénomination : <strong>${statutsData.companyName || '__________________'}</strong>.</p>`;
      html += `<h2>ARTICLE 2 : OBJET SOCIAL</h2>`;
      html += `<p>La société a pour objet en République de Côte d'Ivoire et à l'étranger :<br>${statutsData.objet || '__________________'}.</p>`;
      html += `<h2>ARTICLE 3 : SIÈGE SOCIAL ET CAPITAL</h2>`;
      html += `<p>Le siège social est fixé à : ${statutsData.address || '__________________'}.<br>Le capital social est fixé à la somme de <strong>${statutsData.capital || '1000000'} FCFA</strong>, divisé en ${statutsData.parts || '100'} parts sociales, libérées et souscrites en totalité.</p>`;
      html += `<h2>ARTICLE 4 : GÉRANCE</h2>`;
      html += `<p>La société est gérée par <strong>${statutsData.gerant || '__________________'}</strong>, désigné(e) pour une durée indéterminée.</p>`;
      html += `<p style="margin-top:50px;">Fait à ${statutsData.city || '__________________'}, pour servir et valoir ce que de droit.</p>`;
      html += `<p style="margin-top:50px;text-align:right;"><strong>SIGNATURE(S)</strong></p>`;
      html += `</body></html>`;
      return html;
    } else if (type === 'attestation') {
      const today = new Date(attestationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Attestation</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;text-align:center;font-size:24px;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${attestationData.senderName || 'Votre Nom'}</h1><p>${attestationData.senderAddress || ''}<br>${attestationData.senderContact || ''}</p></div><div style="text-align:right;"><p>${attestationData.location || ''}, le ${today}</p></div></div>`;
      if (attestationData.recipientName) {
         html += `<div class="recipient"><p><strong>À l'attention de :</strong><br>${attestationData.recipientName}</p></div>`;
      }
      html += `<div class="subject">Objet : ${attestationData.subject || 'Attestation'}</div>`;
      html += `<p>${attestationData.content ? attestationData.content.replace(/\n/g, '<br>') : ''}</p>`;
      html += `<div class="signature">Signature<br><br>`;
      if (attestationData.signatureImage) {
         html += `<img src="${attestationData.signatureImage}" style="max-height:80px; max-width:150px; margin-bottom:10px;" /><br>`;
      }
      html += `${attestationData.signature || attestationData.senderName || ''}</div></body></html>`;
      return html;
    } else if (type === 'resiliation') {
      const today = new Date(resiliationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Résiliation</title><style>body{font-family:Arial,sans-serif;padding:60px;color:#1e293b;line-height:1.6;}h1{color:${template.primary};}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.recipient{margin-bottom:30px;text-align:right;}.subject{font-weight:bold;color:${template.primary};margin:20px 0;}p{margin-bottom:15px;text-align:justify;}.signature{margin-top:60px;text-align:right;font-weight:bold;color:${template.primary};}</style></head><body>`;
      html += `<div class="header"><div><h1>${resiliationData.senderName || 'Votre Nom'}</h1><p>${resiliationData.senderAddress || ''}<br>Contrat N°: ${resiliationData.contractNumber || ''}<br>${resiliationData.senderContact || ''}</p></div><div style="text-align:right;"><p>${resiliationData.location || ''}, le ${today}</p></div></div>`;
      html += `<div class="recipient"><p><strong>${resiliationData.recipientName || 'Service Client'}</strong><br>${resiliationData.recipientAddress || ''}</p></div>`;
      html += `<div class="subject">Objet : ${resiliationData.subject || 'Résiliation d\'abonnement'}</div>`;
      html += `<p>${resiliationData.content ? resiliationData.content.replace(/\n/g, '<br>') : ''}</p>`;
      html += `<div class="signature">Signature<br><br>${resiliationData.signature || resiliationData.senderName || ''}</div></body></html>`;
      return html;
    } else if (type === 'quittance') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Quittance de Loyer</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#000;line-height:1.6;}h1{text-align:center;text-decoration:underline;margin-bottom:30px;color:${template.primary};}.box{border:2px solid ${template.primary};padding:20px;margin-bottom:20px;border-radius:8px;}table{width:100%;margin-bottom:20px;}td{padding:8px;}</style></head><body>`;
      html += `<h1>QUITTANCE DE LOYER</h1>`;
      html += `<div class="box"><p><strong>Période :</strong> ${quittanceData.periode || ''}</p><p><strong>Date d'émission :</strong> ${quittanceData.dateEmission ? new Date(quittanceData.dateEmission).toLocaleDateString('fr-FR') : ''}</p></div>`;
      html += `<p>Je soussigné(e) <strong>${quittanceData.bailleurName || ''}</strong>, propriétaire du logement situé à <strong>${quittanceData.locataireAddress || ''}</strong>,</p>`;
      html += `<p>Déclare avoir reçu de <strong>${quittanceData.locataireName || ''}</strong>, la somme de <strong>${(quittanceData.montant || 0).toLocaleString('fr-FR')} FCFA</strong> (${quittanceData.montantLettres || ''} FCFA), au titre du loyer et des charges pour la période sus-indiquée.</p>`;
      html += `<p>Cette quittance est délivrée pour servir et valoir ce que de droit.</p>`;
      html += `<div style="text-align:right; margin-top:50px;"><strong>Le Bailleur</strong><br><br>`;
      if (quittanceData.signatureImage) {
         html += `<img src="${quittanceData.signatureImage}" style="max-height:80px; margin-bottom:10px;" /><br>`;
      }
      html += `</div></body></html>`;
      return html;
    } else if (type === 'paie') {
      let html = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Fiche de Paie</title><style>body{font-family:Arial,sans-serif;padding:30px;color:#000;font-size:14px;}h1{text-align:center;background:${template.primary};color:white;padding:10px;text-transform:uppercase;margin-bottom:30px;}.grid{display:flex;justify-content:space-between;margin-bottom:20px;}.box{border:1px solid #ccc;padding:15px;width:48%;}table{width:100%;border-collapse:collapse;margin-top:20px;}th,td{border:1px solid #ccc;padding:8px;text-align:left;}th{background:#f3f4f6;}</style></head><body>`;
      html += `<h1>BULLETIN DE PAIE</h1>`;
      html += `<div class="grid"><div class="box"><strong>EMPLOYEUR</strong><br>${paieData.companyName || ''}<br>${paieData.companyAddress || ''}<br>N° CNPS: ${paieData.companyCNPS || ''}</div><div class="box"><strong>EMPLOYÉ(E)</strong><br>${paieData.employeeName || ''}<br>Poste: ${paieData.employeeJob || ''}<br>Matricule: ${paieData.employeeId || ''}</div></div>`;
      html += `<p><strong>Période de paie :</strong> ${paieData.periode || ''}</p>`;
      const sb = parseFloat(paieData.salaireBase) || 0;
      const pt = parseFloat(paieData.primeTransport) || 0;
      const pl = parseFloat(paieData.primeLogement) || 0;
      const cnps = paieData.applyCNPS === 'oui' ? sb * 0.063 : 0;
      const net = sb + pt + pl - cnps;
      html += `<table><thead><tr><th>Désignation</th><th>Gains (FCFA)</th><th>Retenues (FCFA)</th></tr></thead><tbody>`;
      html += `<tr><td>Salaire de Base</td><td>${sb.toLocaleString('fr-FR')}</td><td></td></tr>`;
      html += `<tr><td>Prime de Transport</td><td>${pt.toLocaleString('fr-FR')}</td><td></td></tr>`;
      html += `<tr><td>Prime de Logement</td><td>${pl.toLocaleString('fr-FR')}</td><td></td></tr>`;
      html += `<tr><td>Retenue CNPS (6.3%)</td><td></td><td>${cnps.toLocaleString('fr-FR')}</td></tr>`;
      html += `</tbody></table>`;
      html += `<h2 style="text-align:right; margin-top:20px;">NET À PAYER : ${net.toLocaleString('fr-FR')} FCFA</h2>`;
      html += `<div style="margin-top:50px; text-align:right;"><strong>Signature de l'Employeur</strong><br><br>`;
      if (paieData.signatureImage) {
         html += `<img src="${paieData.signatureImage}" style="max-height:80px; margin-bottom:10px;" /><br>`;
      }
      html += `</div></body></html>`;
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
    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    let filename = 'Document';
    if (type === 'cv') filename = 'CV';
    if (type === 'lettre') filename = 'Lettre_Motivation';
    if (type === 'attestation') filename = 'Attestation';
    if (type === 'resiliation') filename = 'Resiliation';
    if (type === 'quittance') filename = 'Quittance_Loyer';
    if (type === 'paie') filename = 'Fiche_De_Paie';
    if (type === 'facture') filename = (factureData && factureData.invoiceType) ? factureData.invoiceType.replace(' ', '_') : 'Facture';
    if (type === 'bail') filename = 'Contrat_de_Bail';
    if (type === 'travail') filename = 'Contrat_de_Travail';
    if (type === 'statuts') filename = 'Statuts_Societe';
    
    link.download = `${filename}_SWEETO-DOCS.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };
const handleAction = (actionFn) => {
    onConsumeCredit(); // Will decrease credit if it's a 1-doc plan, does nothing if sub
    actionFn();
  };

  const initPayment = (amount, plan) => {
    if (!window.CinetPay) return alert("Le module de paiement n'est pas chargé.");
    const txId = 'TX_' + Math.floor(Math.random() * 100000000) + '_' + Date.now();
    
    window.CinetPay.setConfig({
        apikey: '23287399564b184c718a2d1.95679549', // Test API Key
        site_id: '422368', // Test Site ID
        notify_url: 'http://localhost:3000',
        mode: 'PRODUCTION' 
    });
    
    window.CinetPay.getCheckout({
        transaction_id: txId,
        amount: amount,
        currency: 'XOF',
        channels: 'ALL',
        description: `Paiement pour ${plan}`,
        customer_name: currentUser?.name || 'Client',
        customer_email: currentUser?.email || 'client@email.com',
        customer_phone_number: '00000000',
        customer_city: 'Abidjan',
        customer_country: 'CI'
    });
    
    window.CinetPay.waitResponse(function(data) {
        if (data.status == "ACCEPTED") {
            onPaymentSuccess(plan);
        }
    });
    window.CinetPay.onError(function(data) {
        console.log(data);
    });
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-2xl max-w-2xl w-full ${isDark ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-2xl p-6 overflow-y-auto max-h-[90vh]`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{hasAccess ? 'Exporter le document' : 'Débloquer les exports'}</h3>
          <button onClick={onClose} className={`p-2 rounded-lg transition ${isDark ? 'hover:bg-[#2a3142] text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        {hasAccess ? (
            !template ? (
                <div className="text-center py-8">
                   <div className="text-5xl mb-4">🎉</div>
                   <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Template Débloqué !</h4>
                   <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Vous avez maintenant accès aux templates et exports.</p>
                   <button onClick={onClose} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold w-full hover:bg-blue-700 transition">Continuer</button>
                </div>
            ) : (
            <>
                <div className="space-y-3">
                  <button onClick={() => handleAction(() => window.print())} className={`w-full p-4 rounded-xl border-2 transition flex items-center gap-4 ${isDark ? 'border-[#2a3142] hover:border-blue-500 hover:bg-blue-500/10' : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'}`}>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white text-xl shadow-md">📕</div>
                    <div className="text-left flex-1"><div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Télécharger en PDF</div><div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Format PDF prêt à imprimer</div></div>
                  </button>
                  {!['facture', 'adv_facture'].includes(type) && (
                    <button onClick={() => handleAction(downloadWord)} className={`w-full p-4 rounded-xl border-2 transition flex items-center gap-4 ${isDark ? 'border-[#2a3142] hover:border-blue-500 hover:bg-blue-500/10' : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'}`}>
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl shadow-md">📘</div>
                      <div className="text-left flex-1"><div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Télécharger en Word</div><div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Format .doc modifiable</div></div>
                    </button>
                  )}
                  <button onClick={() => handleAction(() => window.print())} className={`w-full p-4 rounded-xl border-2 transition flex items-center gap-4 ${isDark ? 'border-[#2a3142] hover:border-blue-500 hover:bg-blue-500/10' : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'}`}>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-white text-xl shadow-md">🖨️</div>
                    <div className="text-left flex-1"><div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Imprimer</div><div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Envoyer à l'imprimante</div></div>
                  </button>
                </div>
                <p className={`text-xs text-center mt-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>💡 Astuce : Pour le PDF, utilisez "Enregistrer en PDF" dans la boîte de dialogue d'impression</p>
            </>
            )
        ) : (
            <div>
                <p className={`mb-6 text-center ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Choisissez une option pour télécharger votre document sans filigrane.</p>
                <div className="grid md:grid-cols-3 gap-4">
                    <div onClick={() => initPayment(500, 'doc')} className={`cursor-pointer border-2 rounded-xl p-4 text-center transition hover:border-blue-500 ${isDark ? 'border-[#2a3142] bg-[#0f1419]' : 'border-gray-200 bg-gray-50'}`}>
                        <div className="font-bold text-lg mb-2">1 Export</div>
                        <div className="text-3xl font-black text-blue-600 mb-2">500 <span className="text-sm">FCFA</span></div>
                        <div className="text-sm text-gray-500">Usage unique</div>
                    </div>
                    <div onClick={() => initPayment(5000, 'month')} className={`cursor-pointer border-2 border-blue-500 rounded-xl p-4 text-center transition shadow-lg relative ${isDark ? 'bg-blue-900/20' : 'bg-blue-50'}`}>
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">POPULAIRE</div>
                        <div className="font-bold text-lg mb-2">1 Mois</div>
                        <div className="text-3xl font-black text-blue-600 mb-2">5000 <span className="text-sm">FCFA</span></div>
                        <div className="text-sm text-gray-500">Exports illimités</div>
                    </div>
                    <div onClick={() => initPayment(20000, 'year')} className={`cursor-pointer border-2 rounded-xl p-4 text-center transition hover:border-blue-500 ${isDark ? 'border-[#2a3142] bg-[#0f1419]' : 'border-gray-200 bg-gray-50'}`}>
                        <div className="font-bold text-lg mb-2">1 An</div>
                        <div className="text-3xl font-black text-blue-600 mb-2">20000 <span className="text-sm">FCFA</span></div>
                        <div className="text-sm text-gray-500">Exports illimités</div>
                    </div>
                </div>
                <div className="mt-6 p-4 rounded-lg bg-orange-100 text-orange-800 text-sm border border-orange-200">
                    <strong>Note (Test):</strong> Le paiement CinetPay est activé. Ajoutez vos clés API réelles (Site ID et API Key) dans le code pour recevoir l'argent.
                </div>
            </div>
        )}
      </motion.div>
    </div>
  );
};


export default function App() {
  const [page, setPage] = useState('home');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [activeTab, setActiveTab] = useState('modele');
  const [lettreTab, setLettreTab] = useState('coordonnees');
  const [isDark, setIsDark] = useState(false);
  const [showCvPreview, setShowCvPreview] = useState(false);
  const [showAIGenerator, setShowAIGenerator] = useState(false);
  const [activeAITarget, setActiveAITarget] = useState(null);

  const handleAITrigger = (field) => {
    setActiveAITarget(field);
    setShowAIGenerator(true);
  };
  const [showImportModal, setShowImportModal] = useState(false);

  const handleAIGenerate = (aiData) => {
    switch (page) {
      case 'cv': setCvData(prev => ({ ...prev, ...aiData })); break;
      case 'lettre': setLettreData(prev => ({ ...prev, ...aiData })); break;
      case 'facture': setFactureData(prev => ({ ...prev, ...aiData })); break;
      case 'attestation': setAttestationData(prev => ({ ...prev, ...aiData })); break;
      case 'resiliation': setResiliationData(prev => ({ ...prev, ...aiData })); break;
      case 'quittance': setQuittanceData(prev => ({ ...prev, ...aiData })); break;
      case 'paie': setPaieData(prev => ({ ...prev, ...aiData })); break;
      case 'bail': setBailData(prev => ({ ...prev, ...aiData })); break;
      case 'travail': setTravailData(prev => ({ ...prev, ...aiData })); break;
      case 'statuts': setStatutsData(prev => ({ ...prev, ...aiData })); break;
      default: break;
    }
  };

  const getCurrentData = () => {
    switch (page) {
      case 'cv': return cvData;
      case 'lettre': return lettreData;
      case 'facture': return factureData;
      case 'attestation': return attestationData;
      case 'resiliation': return resiliationData;
      case 'quittance': return quittanceData;
      case 'paie': return paieData;
      case 'bail': return bailData;
      case 'travail': return travailData;
      case 'statuts': return statutsData;
      default: return {};
    }
  };
  const [showLettrePreview, setShowLettrePreview] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [authPage, setAuthPage] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const fileInputRef = useRef(null);

  const [_hasAccessState, setHasAccess] = useState(false);
  const hasAccess = true; // TEMPORARY BYPASS: Allow PRO features since payment is not yet integrated
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("hasSeenTourV2")) {
      setShowTour(true);
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      const subData = JSON.parse(localStorage.getItem(`sub_${currentUser.email}`) || '{}');
      const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0');
      
      if ((subData.expiresAt && new Date(subData.expiresAt) > new Date()) || docCredit > 0) {
        setHasAccess(true);
      } else {
        setHasAccess(false);
      }
    } else {
      setHasAccess(false);
    }
  }, [currentUser]);

  const handlePaymentSuccess = (plan) => {
    if (!currentUser) return;
    
    if (plan === 'doc') {
      const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0');
      localStorage.setItem(`docCredit_${currentUser.email}`, docCredit + 1);
    } else {
      let expiresAt = new Date();
      if (plan === 'month') expiresAt.setMonth(expiresAt.getMonth() + 1);
      if (plan === 'year') expiresAt.setFullYear(expiresAt.getFullYear() + 1);
      localStorage.setItem(`sub_${currentUser.email}`, JSON.stringify({ plan, expiresAt: expiresAt.toISOString() }));
    }
    setHasAccess(true);
  };

  const consumeCredit = () => {
    if (!currentUser) return;
    const subData = JSON.parse(localStorage.getItem(`sub_${currentUser.email}`) || '{}');
    // If they have a valid sub, do not consume credit
    if (subData.expiresAt && new Date(subData.expiresAt) > new Date()) {
        return;
    }
    // Otherwise consume the doc credit
    const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0');
    if (docCredit > 0) {
        localStorage.setItem(`docCredit_${currentUser.email}`, docCredit - 1);
        if (docCredit - 1 <= 0) {
            // Give them a moment to download before locking UI, or don't change hasAccess immediately so they can see the buttons, but wait, the modal closes or they might click twice.
            // Let's just lock it on next modal open to be safe, or just lock it right away.
            // If we lock it immediately, the file will still download but the buttons disappear.
            setHasAccess(false);
        }
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('sweetodocs-theme');
    if (savedTheme === 'dark') setIsDark(true);

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle().then(async ({ data: profile }) => {
          let userProfile = profile;
          
          // If no profile exists (e.g. they just signed up and there is no SQL trigger), create one automatically
          if (!userProfile) {
            const defaultName = session.user.user_metadata?.name || session.user.email.split('@')[0];
            const { data: newProfile } = await supabase.from('profiles').insert([
              { id: session.user.id, name: defaultName, credits: 10, is_pro: false }
            ]).select().maybeSingle();
            
            userProfile = newProfile || { name: defaultName, credits: 10, is_pro: false };
          }
          
          setCurrentUser({
            id: session.user.id,
            email: session.user.email,
            name: userProfile?.name || session.user.email.split('@')[0],
            address: userProfile?.address || '',
            phone: userProfile?.phone || '',
            credits: userProfile?.credits || 10,
            isPro: userProfile?.is_pro || false
          });
        });
      } else {
        setCurrentUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('sweetodocs-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('sweetodocs-user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('sweetodocs-user');
    }
  }, [currentUser]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleAuth = (user) => {
    setCurrentUser(user);
    setAuthPage(null);
    if (pendingAction) {
      const action = pendingAction;
      setPendingAction(null);
      setTimeout(() => action(), 100);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    setShowUserMenu(false);
    setPage('home');
  };

  const requireAuth = (callback) => {
    if (!currentUser) {
      setPendingAction(() => callback);
      setAuthPage('login');
    } else {
      callback();
    }
  };

  const saveDocument = (type) => {
    if (!currentUser) {
        setAuthPage('login');
        return;
    }
    const dataToSave = type === 'cv' ? { ...cvData } : { ...lettreData };
    if (!dataToSave.id) {
        dataToSave.id = `doc_${Date.now()}`;
        if (type === 'cv') setCvData(dataToSave);
        else setLettreData(dataToSave);
    }
    
    const docMeta = {
        id: dataToSave.id,
        type: type,
        name: type === 'cv' ? (dataToSave.firstName ? `CV ${dataToSave.firstName}` : 'Mon CV') : (dataToSave.senderName ? `Lettre ${dataToSave.senderName}` : 'Ma Lettre'),
        lastModified: new Date().toISOString(),
        data: dataToSave,
        template: selectedTemplate
    };

    const storageKey = `sweetodocs-library-${currentUser.email}`;
    const library = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const existingIndex = library.findIndex(doc => doc.id === dataToSave.id);
    if (existingIndex >= 0) {
        library[existingIndex] = docMeta;
    } else {
        library.push(docMeta);
    }
    localStorage.setItem(storageKey, JSON.stringify(library));
    alert("Document sauvegardé dans votre bibliothèque !");
  };

  const [cvData, setCvData] = useState({
    photo: null, firstName: '', lastName: '', jobTitle: '', phone: '', email: '', address: '', city: '', linkedin: '', profile: '',
    experiences: [{ id: 1, title: '', company: '', city: '', start: '', end: '', description: '' }],
    formations: [{ id: 1, diploma: '', school: '', city: '', year: '' }],
    skills: '', languages: '', hobbies: '',
  });

  const [userProfile, setUserProfile] = useState({
    name: '', email: '', phone: '', address: '', logo: ''
  });

  useEffect(() => {
    if (currentUser) {
      setUserProfile({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        address: currentUser.address || '',
        logo: ''
      });
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      supabase.from('profiles').update({
        name: userProfile.name,
        phone: userProfile.phone,
        address: userProfile.address
      }).eq('id', currentUser.id).then();
    }
  }, [userProfile, currentUser]);

  const [attestationData, setAttestationData] = useState({ companyName: userProfile.name, companyAddress: userProfile.address });
  const [resiliationData, setResiliationData] = useState({ senderName: userProfile.name, senderAddress: userProfile.address });
  const [bailData, setBailData] = useState({ bailleurName: userProfile.name });
  const [travailData, setTravailData] = useState({ contractType: 'CDD', employerName: userProfile.name });
  const [statutsData, setStatutsData] = useState({ legalForm: 'SARL', capital: 1000000, parts: 100, founderName: userProfile.name });
  const [factureData, setFactureData] = useState({ invoiceType: 'Facture', items: [{description: '', quantity: 1, price: 0}], applyTVA: 'non', senderName: userProfile.name, senderEmail: userProfile.email, senderPhone: userProfile.phone, senderAddress: userProfile.address });
  const [quittanceData, setQuittanceData] = useState({ bailleurName: userProfile.name, bailleurAddress: userProfile.address });
  const [paieData, setPaieData] = useState({ companyName: userProfile.name, companyAddress: userProfile.address });
  const [lettreData, setLettreData] = useState({
    senderName: userProfile.name, senderAddress: userProfile.address, senderCity: '', senderPhone: userProfile.phone, senderEmail: userProfile.email,
    companyName: '', recruiterName: '', companyAddress: '', companyCity: '', letterSubject: '',
    introduction: '', paragraph1: '', paragraph2: '', paragraph3: '', conclusion: '',
  });

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) { alert('Image invalide'); return; }
      if (file.size > 5 * 1024 * 1024) { alert('Max 5 Mo'); return; }
      const reader = new FileReader();
      reader.onload = (event) => setCvData({ ...cvData, photo: event.target.result });
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoRemove = () => setCvData({ ...cvData, photo: null });

  const addExperience = () => setCvData({ ...cvData, experiences: [...cvData.experiences, { id: Date.now(), title: '', company: '', city: '', start: '', end: '', description: '' }] });
  const removeExperience = (id) => setCvData({ ...cvData, experiences: cvData.experiences.filter(e => e.id !== id) });
  const updateExperience = (id, field, value) => setCvData({ ...cvData, experiences: cvData.experiences.map(e => e.id === id ? { ...e, [field]: value } : e) });

  const addFormation = () => setCvData({ ...cvData, formations: [...cvData.formations, { id: Date.now(), diploma: '', school: '', city: '', year: '' }] });
  const removeFormation = (id) => setCvData({ ...cvData, formations: cvData.formations.filter(f => f.id !== id) });
  const updateFormation = (id, field, value) => setCvData({ ...cvData, formations: cvData.formations.map(f => f.id === id ? { ...f, [field]: value } : f) });

  const cvTabs = [
    { id: 'modele', label: 'Modèle', icon: '🎨' },
    { id: 'infos', label: 'Infos', icon: '👤' },
    { id: 'experiences', label: 'Expériences', icon: '' },
    { id: 'formations', label: 'Formations', icon: '🎓' },
    { id: 'competences', label: 'Compétences', icon: '⭐' },
  ];

  const lettreTabs = [
    { id: 'coordonnees', label: 'Vos coordonnées' },
    { id: 'destinataire', label: 'Destinataire' },
    { id: 'contenu', label: 'Contenu de la lettre' },
  ];

  const inputClass = isDark
    ? "w-full px-4 py-3 bg-[#1e2433] border border-[#2a3142] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
    : "w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

  const labelClass = `block text-sm font-semibold mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`;

  const TopHeader = () => {
    const docType = (page === 'cv' || page === 'lettre') ? page : null;
    return (
      <header className={`sticky top-0 z-50 border-b flex-shrink-0 h-16 flex items-center justify-between px-6 ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={`md:hidden p-2 rounded-lg ${isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div className="flex items-center gap-2 cursor-pointer md:hidden" onClick={() => setPage('home')}>
             <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden shadow-lg bg-white">
               <img src="/logo.png" alt="Sweeto Docs Logo" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>

        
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
        )}

        <div className="flex items-center gap-3">
          {selectedTemplate && docType && (
            <>
              <button onClick={() => saveDocument(docType)} className={`hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-sm transition border-2 ${isDark ? 'border-[#2a3142] text-gray-300 hover:text-white hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50'}`}>
                💾 Sauvegarder
              </button>
              <button onClick={() => docType === 'cv' ? setShowCvPreview(true) : setShowLettrePreview(true)} className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-sm transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-700'}`}>
                👁️ Aperçu
              </button>
              <button onClick={() => setShowDownloadModal(true)} className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg font-medium text-sm shadow-md hover:shadow-lg transition flex items-center gap-2">
                ⬇️ Exporter
              </button>
            </>
          )}
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
          {currentUser ? (
              <div className="relative">
                <button onClick={() => setShowUserMenu(!showUserMenu)} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg transition ${isDark ? 'hover:bg-[#2a3142]' : 'hover:bg-gray-100'}`}>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white text-xs font-bold">
                    {currentUser.name[0].toUpperCase()}
                  </div>
                </button>
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`absolute right-0 mt-2 w-64 rounded-xl shadow-2xl border overflow-hidden ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
                      <div className={`p-4 border-b ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold">
                            {currentUser.name[0].toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`font-semibold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{currentUser.name}</p>
                            <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{currentUser.email}</p>
                          </div>
                        </div>
                      </div>
                      <div className={`p-2 border-b ${isDark ? 'border-[#2a3142]' : 'border-gray-100'}`}>
                        <button onClick={() => { setShowUserMenu(false); setPage('profile'); setSelectedTemplate(null); }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-gray-100'}`}>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                          Mon Profil
                        </button>
                      </div>
                      <div className="p-2">
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 transition">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                          Se déconnecter
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
          ) : (
              <button onClick={() => setAuthPage('login')} className="px-4 py-1.5 text-sm font-semibold bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition">Connexion</button>
          )}
        </div>
      </header>
    );
  };

  const Sidebar = () => {
    const NavItem = ({ id, activePage, icon, label, pro, onClick }) => (
      <button 
        id={id} 
        onClick={onClick} 
        className={`group relative flex items-center gap-3 w-full px-3 py-2.5 rounded-lg font-medium transition-all duration-200 overflow-hidden
          ${page === activePage && !selectedTemplate 
            ? (isDark ? 'bg-[#2a3142] text-white shadow-sm' : 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100/50') 
            : (isDark ? 'text-gray-400 hover:text-white hover:bg-[#222836]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70')}
          ${isSidebarCollapsed ? 'justify-center' : ''}`}
      >
        {page === activePage && !selectedTemplate && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-md shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
        )}
        <span className={`flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-110 
          ${page === activePage && !selectedTemplate ? 'drop-shadow-md' : 'opacity-80'}`} style={{ fontSize: '1.25rem' }}>
          {icon}
        </span>
        {!isSidebarCollapsed && (
          <span className="whitespace-nowrap flex-1 text-left tracking-wide text-[0.95rem]">{label}</span>
        )}
        {!isSidebarCollapsed && pro && (
          <span className="ml-auto flex-shrink-0 uppercase tracking-widest text-[9px] font-bold px-1.5 py-0.5 rounded bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-sm">
            PRO
          </span>
        )}
      </button>
    );

    const NavHeader = ({ label }) => {
      if (isSidebarCollapsed) {
        return <div className="mt-5 mb-2 mx-auto w-8 border-t border-gray-200 dark:border-[#2a3142]"></div>;
      }
      return (
        <div className="mt-6 mb-2 px-3 flex items-center gap-2">
          <div className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            {label}
          </div>
          <div className={`flex-1 h-px ${isDark ? 'bg-[#2a3142]' : 'bg-gray-100'}`}></div>
        </div>
      );
    };

    return (
      <>
        {isSidebarOpen && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>}
        <aside className={`fixed md:relative z-40 inset-y-0 left-0 ${isSidebarCollapsed ? 'w-20' : 'w-[260px]'} transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col ${isDark ? 'bg-[#151923] border-r border-[#2a3142] shadow-[4px_0_24px_rgba(0,0,0,0.2)]' : 'bg-[#fcfcfc] border-r border-gray-200 shadow-[4px_0_24px_rgba(0,0,0,0.02)]'}`}>
          <div className="p-4 border-b h-16 flex items-center justify-between overflow-hidden shrink-0" style={{ borderColor: isDark ? '#2a3142' : '#f0f0f0' }}>
              <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { setPage('home'); setIsSidebarOpen(false); }}>
                 <div className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden shadow-[0_4px_12px_rgba(59,130,246,0.3)] group-hover:shadow-[0_4px_16px_rgba(59,130,246,0.5)] transition-all flex-shrink-0 bg-white">
                   <img src="/logo.png" alt="Sweeto Docs Logo" className="w-full h-full object-cover" />
                 </div>
                 {!isSidebarCollapsed && <h1 className={`text-xl font-black tracking-tight whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r ${isDark ? 'from-white to-gray-400' : 'from-gray-900 to-gray-600'}`}>SWEETO<span className="font-light">DOCS</span></h1>}
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className={`md:hidden p-2 rounded-lg ${isDark ? 'text-gray-400 hover:bg-[#2a3142]' : 'text-gray-500 hover:bg-gray-100'}`}>
                ✕
              </button>
          </div>
          <div className="px-3 py-4 flex-1 flex flex-col gap-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
             <NavItem id="tour-home-btn" activePage="home" icon={
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
             } label="Tableau de bord" onClick={() => { setPage('home'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             
             <NavItem id="tour-library-btn" activePage="library" icon={
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
             } label="Ma Bibliothèque" onClick={() => { requireAuth(() => { if (!hasAccess) { setShowDownloadModal(true); } else { setPage('library'); setSelectedTemplate(null); setIsSidebarOpen(false); } }); }} />

             
             <NavHeader label="Création" />
             <NavItem id="tour-cv-btn" activePage="cv" icon="📄" label="Modèles CV" onClick={() => { setPage('cv'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem id="tour-lettres-btn" activePage="lettre" icon="✉️" label="Modèles Lettres" onClick={() => { setPage('lettre'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />

             <NavHeader label="Administratif" />
             <NavItem activePage="attestation" icon="📜" label="Attestations" onClick={() => { setPage('attestation'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem activePage="resiliation" icon="✂️" label="Résiliations" onClick={() => { setPage('resiliation'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem activePage="facture" icon="🧾" label="Factures & Devis" onClick={() => { setPage('facture'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem activePage="adv_facture" icon="✨" label="Facture Avancée (Pro)" onClick={() => { setPage('adv_facture'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem activePage="quittance" icon="🏠" label="Quittance de Loyer" onClick={() => { setPage('quittance'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem activePage="paie" icon="💵" label="Fiche de Paie" onClick={() => { setPage('paie'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />

             <NavHeader label="Juridique" />
             <NavItem activePage="bail" icon="🏠" label="Contrats de Bail" pro onClick={() => { setPage('bail'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem activePage="travail" icon="🤝" label="Contrats de Travail" pro onClick={() => { setPage('travail'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />
             <NavItem activePage="statuts" icon="🏛️" label="Statuts Société" pro onClick={() => { setPage('statuts'); setSelectedTemplate(null); setIsSidebarOpen(false); }} />

             <div className="mt-auto pt-6 pb-2">
               <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className={`hidden md:flex items-center justify-center w-full p-2.5 rounded-lg border border-transparent transition-all hover:border-gray-200 dark:hover:border-[#2a3142] ${isDark ? 'text-gray-500 hover:text-gray-300 hover:bg-[#222836]' : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100'}`}>
                 <svg className={`w-5 h-5 transform transition-transform duration-300 ${isSidebarCollapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
               </button>
             </div>
          </div>
        </aside>
      </>
    );
  };

  // LOADING SCREEN
  if (isLoading) {
    return (
      <div className={`fixed inset-0 z-[200] flex flex-col items-center justify-between ${isDark ? 'bg-[#0f1419]' : 'bg-white'}`}>
        <div className="flex-1 flex flex-col items-center justify-center animate-pulse">
          <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 flex items-center justify-center text-white font-black text-4xl shadow-[0_8px_32px_rgba(59,130,246,0.4)] mb-4">
            SD
          </div>
        </div>
        <div className="pb-12 text-center">
          <p className={`text-xs font-semibold tracking-[0.2em] mb-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>FROM</p>
          <div className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">
            SWEETO
          </div>
        </div>
      </div>
    );
  }

  // AUTH PAGE
  if (authPage) {
    return (
      <AuthPage
        mode={authPage}
        onModeChange={setAuthPage}
        onAuth={handleAuth}
        isDark={isDark}
        onBack={() => { setAuthPage(null); setPendingAction(null); }}
        onToggleTheme={toggleTheme}
      />
    );
  }


  const renderPageContent = () => {

  // GENERIC PAGE GENERATOR FOR BAIL, TRAVAIL, STATUTS
  const renderLegalPage = (pageName, title, subtitle, templates, data, setData, FormComponent, icon) => {
    if (page === pageName && !selectedTemplate) {
      if (!currentUser) { setAuthPage('login'); return null; }
      return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{subtitle}</p>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {templates.map((template, idx) => (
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
    if (page === pageName && selectedTemplate) {
      if (!currentUser) { setAuthPage('login'); return null; }
      return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
          <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
            <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
               <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
                 <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">{icon}</span> Éditeur Juridique</h2>
                 <div className="flex gap-2">
                   <button onClick={() => setShowAIGenerator(true)} className="text-sm px-3 py-1.5 rounded-lg border border-transparent font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-md flex items-center gap-1">✨ IA <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setShowImportModal(true)} className={`text-sm px-3 py-1.5 rounded-lg border font-bold transition flex items-center gap-1 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                   <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
                 </div>
               </div>
               <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                  <FormComponent data={data} onChange={setData} isDark={isDark} onAITrigger={handleAITrigger} />
               </div>
            </div>
            <div className={`flex-1 p-4 lg:p-8 flex flex-col overflow-hidden ${isDark ? 'bg-[#0f1419]' : 'bg-gray-100'}`}>
               <div className="flex-1 bg-white dark:bg-[#1a1f2e] rounded-2xl shadow-sm border border-gray-200 dark:border-[#2a3142] overflow-hidden flex flex-col">
                  <div className={`p-3 border-b flex justify-between items-center bg-gray-50/50 dark:bg-[#151923]/50`}>
                     <div className="flex gap-2">
                       <span className="w-3 h-3 rounded-full bg-red-400"></span><span className="w-3 h-3 rounded-full bg-yellow-400"></span><span className="w-3 h-3 rounded-full bg-green-400"></span>
                     </div>
                     <div className={`text-xs font-medium px-3 py-1 rounded-full ${isDark ? 'bg-[#2a3142] text-gray-300' : 'bg-white text-gray-600 shadow-sm border border-gray-200'}`}>Le texte complet sera généré à l'export</div>
                  </div>
                  <div className="flex-1 p-8 overflow-y-auto bg-gray-100/50 dark:bg-black/20 flex justify-center custom-scrollbar">
                     <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-12 relative transition-all" style={{ fontFamily: '"Times New Roman", serif', color: '#000' }}>
                        <h1 className="text-2xl font-bold text-center underline mb-8">APERÇU JURIDIQUE</h1>
                        <p className="text-gray-500 italic text-center mb-10">Les clauses légales complexes seront insérées automatiquement lors du téléchargement du document avec vos informations.</p>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-5/6 h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-4/6 h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                        <div className="w-full h-4 bg-gray-200 rounded mb-4"></div>
                     </div>
                  </div>
               </div>
               <div className="mt-4 flex justify-end gap-3 shrink-0">
                 <button onClick={() => { requireAuth(() => { setShowDownloadModal(true); }); }} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-all flex items-center gap-2">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                   Télécharger le Document
                 </button>
               </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // PROFILE PAGE
  if (page === 'profile') {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="mb-10 text-center">
            <h1 className={`text-4xl font-black mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Mon Profil / Entreprise</h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Configurez vos informations par défaut pour le pré-remplissage des documents.</p>
          </div>
          
          <div className={`p-8 rounded-3xl shadow-xl border ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-100'}`}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Nom Complet / Nom Entreprise</label>
                <input type="text" value={userProfile.name} onChange={(e) => setUserProfile({...userProfile, name: e.target.value})} className={`w-full p-4 rounded-xl border-2 transition-all ${isDark ? 'bg-[#0f1419] border-[#2a3142] text-white focus:border-blue-500' : 'bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white'}`} placeholder="Ex: Jean Dupont ou Mon Entreprise SARL" />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
                <input type="email" value={userProfile.email} onChange={(e) => setUserProfile({...userProfile, email: e.target.value})} className={`w-full p-4 rounded-xl border-2 transition-all ${isDark ? 'bg-[#0f1419] border-[#2a3142] text-white focus:border-blue-500' : 'bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white'}`} placeholder="contact@email.com" />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Téléphone</label>
                <input type="text" value={userProfile.phone} onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})} className={`w-full p-4 rounded-xl border-2 transition-all ${isDark ? 'bg-[#0f1419] border-[#2a3142] text-white focus:border-blue-500' : 'bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white'}`} placeholder="+225 0102030405" />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Adresse</label>
                <input type="text" value={userProfile.address} onChange={(e) => setUserProfile({...userProfile, address: e.target.value})} className={`w-full p-4 rounded-xl border-2 transition-all ${isDark ? 'bg-[#0f1419] border-[#2a3142] text-white focus:border-blue-500' : 'bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white'}`} placeholder="Cocody Angré, Abidjan" />
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button onClick={() => setPage('home')} className="px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all">
                Sauvegarder les Paramètres
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // HOME PAGE
  if (page === 'home') {
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419]' : 'bg-[#fcfcfc]'}`}>
        
        {/* HERO SECTION */}
        <section id="accueil" className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-sky-400/20 to-indigo-500/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

          <div className="text-center max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8 ${isDark ? 'bg-blue-900/30 text-blue-300 border border-blue-800/50' : 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'}`}>
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                Nouvelles Catégories PRO Disponibles
              </div>
              <h1 className={`text-5xl md:text-7xl font-black leading-tight mb-8 tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Générez vos <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">documents</span> en quelques clics
              </h1>
              <p className={`text-lg md:text-xl mb-12 leading-relaxed max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                CVs, Lettres de motivation, Factures, et <b className={isDark ? 'text-white' : 'text-gray-900'}>Contrats Juridiques PRO</b> adaptés au marché ivoirien. Une suite complète avec aperçu en direct et export PDF/Word.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button onClick={() => requireAuth(() => setPage('cv'))} className="px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-xl font-bold shadow-[0_8px_24px_rgba(59,130,246,0.3)] hover:shadow-[0_12px_32px_rgba(59,130,246,0.4)] hover:-translate-y-1 transition-all">
                  Commencer avec un CV
                </button>
                <button onClick={() => requireAuth(() => setPage('bail'))} className={`px-8 py-4 rounded-xl font-bold hover:-translate-y-1 transition-all flex items-center gap-2 border-2 ${isDark ? 'bg-[#151923] text-white border-[#2a3142] hover:border-indigo-500' : 'bg-white text-gray-900 border-gray-200 hover:border-indigo-500 hover:shadow-lg'}`}>
                  Explorer les Contrats PRO <span className="text-[10px] bg-gradient-to-r from-orange-400 to-red-500 text-white px-2 py-0.5 rounded uppercase tracking-wider shadow-sm">Nouveau</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section id="documents" className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            
            <motion.div whileHover={{ y: -8 }} className={`group relative rounded-3xl p-8 border cursor-pointer transition-all overflow-hidden ${isDark ? 'bg-[#151923] border-[#2a3142] hover:border-blue-500/50 hover:shadow-[0_8px_32px_rgba(59,130,246,0.15)]' : 'bg-white border-gray-100 hover:border-blue-300 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-blue-500/10'}`} onClick={() => requireAuth(() => setPage('cv'))}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/20 text-blue-600 flex items-center justify-center text-3xl mb-6">📄</div>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Pôle Création</h3>
              <p className={`mb-6 text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>30+ Templates de CV et 12+ Lettres de motivation professionnels, designés pour séduire les recruteurs et générés instantanément.</p>
              <div className="text-blue-600 font-bold group-hover:translate-x-2 transition-transform text-sm flex items-center gap-2">Découvrir les modèles <span>→</span></div>
            </motion.div>

            <motion.div whileHover={{ y: -8 }} className={`group relative rounded-3xl p-8 border cursor-pointer transition-all overflow-hidden ${isDark ? 'bg-[#151923] border-[#2a3142] hover:border-indigo-500/50 hover:shadow-[0_8px_32px_rgba(99,102,241,0.15)]' : 'bg-white border-gray-100 hover:border-indigo-300 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-indigo-500/10'}`} onClick={() => requireAuth(() => setPage('facture'))}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-indigo-600/20 text-indigo-600 flex items-center justify-center text-3xl mb-6">🧾</div>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Administratif</h3>
              <p className={`mb-6 text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Générez des factures, devis, attestations diverses et lettres de résiliation avec des calculs automatisés en format PDF ou Word.</p>
              <div className="text-indigo-600 font-bold group-hover:translate-x-2 transition-transform text-sm flex items-center gap-2">Générer un document <span>→</span></div>
            </motion.div>

            <motion.div whileHover={{ y: -8 }} className={`group relative rounded-3xl p-8 border cursor-pointer transition-all overflow-hidden ${isDark ? 'bg-[#151923] border-[#2a3142] hover:border-purple-500/50 hover:shadow-[0_8px_32px_rgba(168,85,247,0.15)]' : 'bg-white border-gray-100 hover:border-purple-300 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-purple-500/10'}`} onClick={() => requireAuth(() => setPage('bail'))}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400 to-red-500 opacity-[0.08] rounded-bl-full pointer-events-none"></div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/20 text-purple-600 flex items-center justify-center text-3xl mb-6 relative z-10">🏛️</div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Juridique</h3>
                <span className="text-[10px] bg-gradient-to-r from-orange-400 to-red-500 text-white px-2 py-0.5 rounded font-black uppercase tracking-widest shadow-sm">PRO</span>
              </div>
              <p className={`mb-6 text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Accès exclusif aux Contrats de Bail, Contrats de Travail et Statuts d'Entreprise, rédigés et blindés juridiquement.</p>
              <div className="text-purple-600 font-bold group-hover:translate-x-2 transition-transform text-sm flex items-center gap-2">Sécuriser mes accords <span>→</span></div>
            </motion.div>

          </div>
        </section>

        {/* FOOTER */}
        <footer id="contact" className={`mt-24 py-12 border-t relative z-10 ${isDark ? 'border-[#2a3142] bg-[#0a0e14]' : 'border-gray-100 bg-[#f8f9fa]'}`}>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden shadow-md bg-white">
                <img src="/logo.png" alt="Sweeto Docs Logo" className="w-full h-full object-cover" />
              </div>
              <h3 className={`font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${isDark ? 'from-white to-gray-400' : 'from-gray-900 to-gray-600'}`}>SWEETO<span className="font-light">DOCS</span></h3>
            </div>
            <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>© 2026 SWEETO-DOCS. Tous droits réservés. Fait avec 💙 en Côte d'Ivoire</p>
            <div className={`mt-4 flex items-center justify-center gap-6 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              <button onClick={() => { setPage('about'); window.scrollTo(0, 0); }} className="hover:text-blue-500 transition">À propos de nous</button>
              <button onClick={() => { setPage('terms'); window.scrollTo(0, 0); }} className="hover:text-blue-500 transition">Conditions d'utilisation</button>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  if (page === 'about') {
    return (
      <div className={`min-h-screen pb-12 transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-[#fcfcfc] text-gray-900'}`}>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-black mb-8">À propos de SWEETO-DOCS</h1>
          <div className={`prose prose-lg max-w-none ${isDark ? 'prose-invert text-gray-300' : 'text-gray-600'}`}>
            <p>
              Bienvenue sur <strong>SWEETO-DOCS</strong>, la plateforme innovante conçue spécifiquement pour la Côte d'Ivoire et l'espace OHADA, qui révolutionne la création de documents professionnels et juridiques.
            </p>
            <p>
              Notre mission est simple : démocratiser l'accès à des documents fiables, esthétiques et conformes, sans avoir besoin de connaissances techniques ou juridiques complexes. Que vous soyez un chercheur d'emploi préparant un CV percutant, un entrepreneur rédigeant des statuts de société, ou un propriétaire établissant un bail, SWEETO-DOCS vous accompagne pas à pas.
            </p>
            <h2 className={`text-2xl font-bold mt-8 mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>L'intelligence Artificielle à votre service</h2>
            <p>
              Nous intégrons les dernières avancées en Intelligence Artificielle pour vous faire gagner un temps précieux. Notre assistant IA est capable de rédiger, de corriger et même de lire vos anciens documents pour pré-remplir instantanément vos formulaires.
            </p>
            <h2 className={`text-2xl font-bold mt-8 mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Sécurité et Confidentialité</h2>
            <p>
              Vos données vous appartiennent. Nous utilisons des protocoles de sécurité de pointe pour garantir que vos informations personnelles et professionnelles restent strictement confidentielles.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'terms') {
    return (
      <div className={`min-h-screen pb-12 transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-[#fcfcfc] text-gray-900'}`}>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-black mb-8">Conditions d'Utilisation</h1>
          <div className={`prose prose-lg max-w-none ${isDark ? 'prose-invert text-gray-300' : 'text-gray-600'}`}>
            <p><em>Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</em></p>
            <h2 className={`text-xl font-bold mt-8 mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>1. Acceptation des conditions</h2>
            <p>En accédant et en utilisant SWEETO-DOCS, vous acceptez de vous conformer aux présentes conditions d'utilisation. Si vous n'acceptez pas ces termes, veuillez ne pas utiliser notre service.</p>
            
            <h2 className={`text-xl font-bold mt-8 mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>2. Utilisation du service</h2>
            <p>SWEETO-DOCS fournit des outils de génération de documents. Les documents juridiques générés sont fournis à titre informatif et ne remplacent en aucun cas les conseils d'un professionnel du droit certifié.</p>
            
            <h2 className={`text-xl font-bold mt-8 mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>3. Propriété Intellectuelle</h2>
            <p>Tous les modèles, designs et codes présents sur la plateforme sont la propriété exclusive de SWEETO-DOCS. Vous êtes autorisé à utiliser les documents générés pour votre usage personnel ou commercial, mais vous ne pouvez pas revendre les modèles vierges.</p>

            <h2 className={`text-xl font-bold mt-8 mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>4. Utilisation de l'IA</h2>
            <p>Les fonctionnalités d'Intelligence Artificielle sont basées sur des modèles génératifs. L'utilisateur est seul responsable de la vérification des informations générées avant leur utilisation finale.</p>
            
            <h2 className={`text-xl font-bold mt-8 mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>5. Limitation de responsabilité</h2>
            <p>SWEETO-DOCS ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation ou de l'impossibilité d'utiliser les documents générés via notre plateforme.</p>
          </div>
        </div>
      </div>
    );
  }

  // CV PAGE - Template Selection
  if (page === 'cv' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className={`text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Choisissez votre <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">template CV</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>30 modèles professionnels avec aperçu et export PDF/Word</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cvTemplates.map((template, idx) => (
              <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -8 }} onClick={() => { if (template.isPro && !hasAccess) { setShowDownloadModal(true); } else { setSelectedTemplate(template); } }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-2xl transition-all">
                  <TemplatePreview template={template} size="md" />
                  {template.isPro && (
                     <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        PRO
                     </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <button className="w-full py-2 bg-white text-gray-900 rounded-lg font-semibold">{template.isPro && !hasAccess ? 'Débloquer PRO' : 'Utiliser ce template'}</button>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{template.name}</h3>
                  <div className="flex gap-1">
                    <div className="w-4 h-4 rounded-full border" style={{ background: template.primary }}></div>
                    <div className="w-4 h-4 rounded-full border" style={{ background: template.accent }}></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // CV PAGE - Editor
  if (page === 'cv' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        

        <div className="max-w-6xl mx-auto px-6 py-8">
          <AnimatePresence mode="wait">
            {activeTab === 'modele' && (
              <motion.div key="modele" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`rounded-2xl p-8 border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Modèle sélectionné</h2>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className={`rounded-xl p-6 ${isDark ? 'bg-[#0f1419]' : 'bg-gray-100'}`}><TemplatePreview template={selectedTemplate} size="lg" /></div>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedTemplate.name}</h3>
                    <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Template professionnel avec mise en page {selectedTemplate.layout === 'sidebar-left' ? 'sidebar gauche' : selectedTemplate.layout === 'sidebar-right' ? 'sidebar droite' : selectedTemplate.layout === 'top-header' ? 'en-tête' : 'deux colonnes'}</p>
                    <div className="flex gap-3 mb-6">
                      <div className="w-12 h-12 rounded-lg border-2" style={{ background: selectedTemplate.primary, borderColor: isDark ? '#2a3142' : '#d1d5db' }}></div>
                      <div className="w-12 h-12 rounded-lg border-2" style={{ background: selectedTemplate.secondary, borderColor: isDark ? '#2a3142' : '#d1d5db' }}></div>
                      <div className="w-12 h-12 rounded-lg border-2" style={{ background: selectedTemplate.accent, borderColor: isDark ? '#2a3142' : '#d1d5db' }}></div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setActiveTab('infos')} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white">Commencer →</button>
                      <button onClick={() => setShowCvPreview(true)} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-700'}`}>👁️ Aperçu</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'infos' && (
              <motion.div key="infos" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`rounded-2xl p-8 border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h2 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>Informations personnelles</h2>
                <div className={`mb-8 pb-8 border-b ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
                  <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Photo de profil</h3>
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <div className={`w-28 h-28 rounded-full overflow-hidden border-2 border-dashed flex items-center justify-center ${isDark ? 'border-[#3a4152] bg-[#0f1419]' : 'border-gray-300 bg-gray-50'}`}>
                        {cvData.photo ? <img src={cvData.photo} alt="Profile" className="w-full h-full object-cover" /> : <svg className={`w-12 h-12 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                      </div>
                      {cvData.photo && <button onClick={handlePhotoRemove} className="absolute -top-1 -right-1 w-7 h-7 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg transition"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>}
                    </div>
                    <div>
                      <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                      <button onClick={() => fileInputRef.current?.click()} className={`px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {cvData.photo ? 'Changer la photo' : 'Ajouter une photo'}
                      </button>
                      <p className={`text-sm mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>JPG, PNG ou WEBP — max 5 Mo.</p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div><label className={labelClass}>Prénom *</label><input type="text" placeholder="ex: Kouamé" value={cvData.firstName} onChange={(e) => setCvData({ ...cvData, firstName: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Nom *</label><input type="text" placeholder="ex: KONÉ" value={cvData.lastName} onChange={(e) => setCvData({ ...cvData, lastName: e.target.value })} className={inputClass} /></div>
                  <div className="md:col-span-2"><label className={labelClass}>Poste visé * <AITrigger fieldName="Votre Métier" onClick={handleAITrigger} /></label><input type="text" placeholder="ex: Comptable Senior, Ingénieur Informatique..." value={cvData.jobTitle} onChange={(e) => setCvData({ ...cvData, jobTitle: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Téléphone</label><input type="tel" placeholder="ex: +225 07 00 00 00 00" value={cvData.phone} onChange={(e) => setCvData({ ...cvData, phone: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Email</label><input type="email" placeholder="ex: kouame.kone@gmail.com" value={cvData.email} onChange={(e) => setCvData({ ...cvData, email: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Adresse</label><input type="text" placeholder="ex: Cocody, Abidjan" value={cvData.address} onChange={(e) => setCvData({ ...cvData, address: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Ville</label><input type="text" placeholder="ex: Abidjan" value={cvData.city} onChange={(e) => setCvData({ ...cvData, city: e.target.value })} className={inputClass} /></div>
                  <div className="md:col-span-2"><label className={labelClass}>LinkedIn (optionnel)</label><input type="text" placeholder="ex: linkedin.com/in/kouame-kone" value={cvData.linkedin} onChange={(e) => setCvData({ ...cvData, linkedin: e.target.value })} className={inputClass} /></div>
                  <div className="md:col-span-2"><label className={labelClass}>Profil / Résumé professionnel</label><textarea rows="4" placeholder="Décrivez votre profil en 3-4 phrases..." value={cvData.profile} onChange={(e) => setCvData({ ...cvData, profile: e.target.value })} className={inputClass} /></div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 justify-between">
                  <div className="flex gap-3">
                    <button onClick={() => setShowAIGenerator(true)} className="px-6 py-3 rounded-lg font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-lg shadow-indigo-500/30 flex items-center gap-2">✨ Générer avec l'IA <span className="bg-amber-400 text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                    <button onClick={() => setShowImportModal(true)} className={`px-6 py-3 rounded-lg font-bold transition border flex items-center gap-2 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer document <span className="bg-amber-400 text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                    <button onClick={() => setShowCvPreview(true)} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-700'}`}>👁️ Aperçu</button>
                  </div>
                  <button onClick={() => setActiveTab('experiences')} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white">Suivant : Expériences →</button>
                </div>
              </motion.div>
            )}

            {activeTab === 'experiences' && (
              <motion.div key="experiences" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                {cvData.experiences.map((exp, idx) => (
                  <div key={exp.id} className={`rounded-2xl p-8 border mb-6 ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Expérience {idx + 1}</h2>
                      {cvData.experiences.length > 1 && <button onClick={() => removeExperience(exp.id)} className="text-red-400 hover:text-red-300 text-sm font-medium">Supprimer</button>}
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="md:col-span-2">
                        <label className={labelClass}>
                          Titre du poste
                          <AITrigger fieldName="Expériences (en bref)" onClick={handleAITrigger} />
                        </label>
                        <input type="text" placeholder="ex: Responsable Commercial" value={exp.title} onChange={(e) => updateExperience(exp.id, 'title', e.target.value)} className={inputClass} />
                      </div>
                      <div><label className={labelClass}>Entreprise *</label><input type="text" placeholder="ex: Orange CI" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} className={inputClass} /></div>
                      <div><label className={labelClass}>Ville</label><input type="text" placeholder="ex: Abidjan" value={exp.city} onChange={(e) => updateExperience(exp.id, 'city', e.target.value)} className={inputClass} /></div>
                      <div><label className={labelClass}>Début</label><input type="text" placeholder="ex: Jan 2020" value={exp.start} onChange={(e) => updateExperience(exp.id, 'start', e.target.value)} className={inputClass} /></div>
                      <div><label className={labelClass}>Fin</label><input type="text" placeholder="ex: Déc 2023 ou Présent" value={exp.end} onChange={(e) => updateExperience(exp.id, 'end', e.target.value)} className={inputClass} /></div>
                      <div className="md:col-span-2"><label className={labelClass}>Description des missions</label><textarea rows="4" placeholder="Décrivez vos principales missions et réalisations..." value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} className={inputClass} /></div>
                    </div>
                  </div>
                ))}
                <button onClick={addExperience} className={`w-full py-4 border-2 border-dashed rounded-xl font-semibold flex items-center justify-center gap-2 transition ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500 text-white' : 'bg-white border-gray-300 hover:border-blue-500 text-gray-900'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  Ajouter une expérience
                </button>
                <div className="mt-6 flex justify-between">
                  <button onClick={() => setActiveTab('infos')} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}>← Précédent</button>
                  <button onClick={() => setActiveTab('formations')} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white">Suivant : Formations →</button>
                </div>
              </motion.div>
            )}

            {activeTab === 'formations' && (
              <motion.div key="formations" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                {cvData.formations.map((form, idx) => (
                  <div key={form.id} className={`rounded-2xl p-8 border mb-6 ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Formation {idx + 1}</h2>
                      {cvData.formations.length > 1 && <button onClick={() => removeFormation(form.id)} className="text-red-400 hover:text-red-300 text-sm font-medium">Supprimer</button>}
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="md:col-span-2">
                        <label className={labelClass}>
                          Diplôme / Formation
                          <AITrigger fieldName="Diplômes" onClick={handleAITrigger} />
                        </label>
                        <input type="text" placeholder="ex: Master en Finance" value={form.diploma} onChange={(e) => updateFormation(form.id, 'diploma', e.target.value)} className={inputClass} />
                      </div>
                      <div><label className={labelClass}>Établissement *</label><input type="text" placeholder="ex: Université FHB" value={form.school} onChange={(e) => updateFormation(form.id, 'school', e.target.value)} className={inputClass} /></div>
                      <div><label className={labelClass}>Ville</label><input type="text" placeholder="ex: Abidjan" value={form.city} onChange={(e) => updateFormation(form.id, 'city', e.target.value)} className={inputClass} /></div>
                      <div><label className={labelClass}>Année d'obtention</label><input type="text" placeholder="ex: 2022" value={form.year} onChange={(e) => updateFormation(form.id, 'year', e.target.value)} className={inputClass} /></div>
                    </div>
                  </div>
                ))}
                <button onClick={addFormation} className={`w-full py-4 border-2 border-dashed rounded-xl font-semibold flex items-center justify-center gap-2 transition ${isDark ? 'bg-[#1a1f2e] border-[#2a3142] hover:border-blue-500 text-white' : 'bg-white border-gray-300 hover:border-blue-500 text-gray-900'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  Ajouter une formation
                </button>
                <div className="mt-6 flex justify-between">
                  <button onClick={() => setActiveTab('experiences')} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}>← Précédent</button>
                  <button onClick={() => setActiveTab('competences')} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white">Suivant : Compétences →</button>
                </div>
              </motion.div>
            )}

            {activeTab === 'competences' && (
              <motion.div key="competences" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`rounded-2xl p-8 border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h2 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>Compétences & Autres informations</h2>
                <div className="space-y-8">
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Compétences</h3>
                    <p className={`text-sm mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Une compétence par ligne</p>
                    <textarea rows="4" placeholder="Microsoft Office&#10;Gestion de projet&#10;Analyse financière" value={cvData.skills} onChange={(e) => setCvData({ ...cvData, skills: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Langues</h3>
                    <p className={`text-sm mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Une langue par ligne</p>
                    <textarea rows="3" placeholder="Français - Langue maternelle&#10;Anglais - Niveau B2" value={cvData.languages} onChange={(e) => setCvData({ ...cvData, languages: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Loisirs & Centres d'intérêt</h3>
                    <textarea rows="3" placeholder="ex: Football, Lecture, Voyages..." value={cvData.hobbies} onChange={(e) => setCvData({ ...cvData, hobbies: e.target.value })} className={inputClass} />
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3 justify-between">
                  <button onClick={() => setActiveTab('formations')} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}>← Précédent</button>
                  <div className="flex gap-3">
                    <button onClick={() => setShowCvPreview(true)} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-700'}`}>👁️ Aperçu</button>
                    <button onClick={() => setShowDownloadModal(true)} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white flex items-center gap-2">
                      ️ Exporter PDF/Word
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ImportModal isOpen={showImportModal} onClose={() => setShowImportModal(false)} onImport={handleAIGenerate} isDark={isDark} docType={page} />
        <CvPreviewModal isOpen={showCvPreview} onClose={() => setShowCvPreview(false)} cvData={cvData} template={selectedTemplate} isDark={isDark} />
        <DownloadModal isOpen={showDownloadModal} onClose={() => { setShowDownloadModal(false); if (currentUser) { const subData = JSON.parse(localStorage.getItem(`sub_${currentUser.email}`) || '{}'); const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0'); setHasAccess((subData.expiresAt && new Date(subData.expiresAt) > new Date()) || docCredit > 0); } }} type="cv" cvData={cvData} lettreData={lettreData} template={selectedTemplate} isDark={isDark} hasAccess={hasAccess} onPaymentSuccess={handlePaymentSuccess} currentUser={currentUser} onConsumeCredit={consumeCredit} />
      </div>
    );
  }



  if (page === 'bail') return renderLegalPage('bail', 'Contrats de Bail', 'Créez votre contrat de location de manière sécurisée.', bailTemplates, bailData, setBailData, ContratBailForm, '🏠');
  if (page === 'travail') return renderLegalPage('travail', 'Contrats de Travail', 'Générez des CDD et CDI conformes.', travailTemplates, travailData, setTravailData, ContratTravailForm, '🤝');
  if (page === 'statuts') return renderLegalPage('statuts', 'Statuts de Société', 'Rédigez les statuts pour la création de votre entreprise.', statutsTemplates, statutsData, setStatutsData, StatutsSocieteForm, '🏛️');
  if (page === 'adv_facture') {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className="h-[calc(100vh-64px)] overflow-hidden">
        <AdvancedInvoiceBuilder isDark={isDark} />
      </div>
    );
  }

  // FACTURE PAGE - Template Selection
  if (page === 'facture' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Créer une <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Facture ou Devis</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Professionnalisez votre entreprise avec des factures parfaites.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {factureTemplates.map((template, idx) => (
              <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -8 }} onClick={() => { if (template.isPro && !hasAccess) { setShowDownloadModal(true); } else { setSelectedTemplate(template); } }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-2xl transition-all">
                  <TemplatePreview template={template} type="facture" size="md" />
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

  // FACTURE PAGE - Editor
  if (page === 'facture' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    
    // Live calculate totals
    const items = factureData.items || [];
    const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.quantity) * parseFloat(item.price) || 0), 0);
    const tva = factureData.applyTVA === 'oui' ? subtotal * 0.18 : 0;
    const total = subtotal + tva;
    
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
             <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
               <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">🧾</span> Éditeur de Facture</h2>
               <div className="flex gap-2">
                 <button onClick={() => setShowAIGenerator(true)} className="text-sm px-3 py-1.5 rounded-lg border border-transparent font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-md flex items-center gap-1">✨ IA <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setShowImportModal(true)} className={`text-sm px-3 py-1.5 rounded-lg border font-bold transition flex items-center gap-1 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
               </div>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <FactureForm data={factureData} onChange={setFactureData} isDark={isDark} onAITrigger={handleAITrigger} />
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
                   <div className={`text-xs font-medium px-3 py-1 rounded-full ${isDark ? 'bg-[#2a3142] text-gray-300' : 'bg-white text-gray-600 shadow-sm border border-gray-200'}`}>Aperçu en direct (Non cliquable)</div>
                </div>
                <div className="flex-1 p-8 overflow-y-auto bg-gray-100/50 dark:bg-black/20 flex justify-center custom-scrollbar">
                   <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-10 relative transition-all text-gray-900" style={{ fontFamily: '"Inter", sans-serif' }}>
                      <div className="flex justify-between border-b-[3px] pb-6 mb-8" style={{ borderColor: selectedTemplate.primary }}>
                         <div>
                            <h1 className="text-4xl font-extrabold uppercase mb-2" style={{ color: selectedTemplate.primary }}>{factureData.invoiceType || 'Facture'}</h1>
                            <p className="text-gray-500 font-medium">N° {factureData.invoiceNumber || 'Brouillon'}</p>
                            <p className="text-gray-500 font-medium">Date: {factureData.date ? new Date(factureData.date).toLocaleDateString('fr-FR') : 'JJ/MM/AAAA'}</p>
                         </div>
                         <div className="text-right">
                            <h2 className="text-xl font-bold" style={{ color: selectedTemplate.primary }}>{factureData.senderName || 'Votre Entreprise'}</h2>
                            <p className="text-gray-600 whitespace-pre-line">{factureData.senderAddress || ''}</p>
                            <p className="text-gray-600">{factureData.senderContact || ''}</p>
                            <p className="text-gray-600 text-sm">{factureData.senderId || ''}</p>
                         </div>
                      </div>
                      
                      <div className="mb-10 p-6 rounded-lg bg-gray-50 border border-gray-100 w-2/3 ml-auto">
                         <p className="text-sm text-gray-500 font-bold uppercase mb-1">À L'ATTENTION DE :</p>
                         <h3 className="text-lg font-bold text-gray-900">{factureData.recipientName || 'Nom du Client'}</h3>
                         <p className="text-gray-700">{factureData.recipientAddress || 'Adresse du client'}</p>
                      </div>

                      <table className="w-full mb-8 border-collapse">
                        <thead>
                           <tr className="border-b-2" style={{ borderColor: selectedTemplate.primary }}>
                             <th className="py-3 text-left text-gray-600 uppercase text-sm font-bold w-[50%]">Désignation</th>
                             <th className="py-3 text-center text-gray-600 uppercase text-sm font-bold w-[15%]">Quantité</th>
                             <th className="py-3 text-right text-gray-600 uppercase text-sm font-bold w-[17.5%]">Prix Unitaire</th>
                             <th className="py-3 text-right text-gray-600 uppercase text-sm font-bold w-[17.5%]">Total</th>
                           </tr>
                        </thead>
                        <tbody>
                           {items.map((item, idx) => (
                              <tr key={idx} className="border-b border-gray-100">
                                <td className="py-3 text-left text-gray-800">{item.description || '...'}</td>
                                <td className="py-3 text-center text-gray-800">{item.quantity || 0}</td>
                                <td className="py-3 text-right text-gray-800">{(item.price || 0).toLocaleString('fr-FR')}</td>
                                <td className="py-3 text-right text-gray-900 font-medium">{((item.quantity || 0) * (item.price || 0)).toLocaleString('fr-FR')}</td>
                              </tr>
                           ))}
                        </tbody>
                      </table>

                      <div className="w-1/2 ml-auto mb-10">
                         <div className="flex justify-between py-2 text-gray-600">
                            <span>Sous-total</span>
                            <span>{subtotal.toLocaleString('fr-FR')} FCFA</span>
                         </div>
                         {factureData.applyTVA === 'oui' && (
                           <div className="flex justify-between py-2 text-gray-600">
                              <span>TVA (18%)</span>
                              <span>{tva.toLocaleString('fr-FR')} FCFA</span>
                           </div>
                         )}
                         <div className="flex justify-between py-3 text-xl font-bold border-t-2" style={{ color: selectedTemplate.primary, borderColor: selectedTemplate.primary }}>
                            <span>TOTAL</span>
                            <span>{total.toLocaleString('fr-FR')} FCFA</span>
                         </div>
                      </div>

                      {factureData.signature && (
                        <div className="w-1/2 ml-auto mb-10 text-right">
                           <p className="font-bold mb-2 text-gray-700">Signature & Cachet</p>
                           <img src={factureData.signature} alt="Signature" className="max-h-24 ml-auto object-contain" />
                        </div>
                      )}

                      <div className="mt-auto pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
                         Merci de votre confiance. En cas de retard de paiement, des pénalités pourront être appliquées.
                      </div>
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

  // QUITTANCE PAGE - Template Selection
  if (page === 'quittance' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Quittances de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Loyer</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Choisissez un modèle et générez votre quittance de loyer.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {quittanceTemplates.map((template, idx) => (
              <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -8 }} onClick={() => { if (template.isPro && !hasAccess) { setShowDownloadModal(true); } else { setSelectedTemplate(template); } }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-2xl transition-all">
                  <TemplatePreview template={template} type="lettre" size="md" />
                  {template.isPro && (
                     <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10 flex items-center gap-1">
                        PRO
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

  // PAIE PAGE - Template Selection
  if (page === 'paie' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Fiches de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Paie</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Générez des bulletins de salaire professionnels.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {paieTemplates.map((template, idx) => (
              <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -8 }} onClick={() => { if (template.isPro && !hasAccess) { setShowDownloadModal(true); } else { setSelectedTemplate(template); } }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-2xl transition-all">
                  <TemplatePreview template={template} type="lettre" size="md" />
                  {template.isPro && (
                     <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10 flex items-center gap-1">
                        PRO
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

  // QUITTANCE PAGE - Editor
  if (page === 'quittance' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
             <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
               <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">🏠</span> Éditeur de Quittance</h2>
               <div className="flex gap-2">
                 <button onClick={() => setShowAIGenerator(true)} className="text-sm px-3 py-1.5 rounded-lg border border-transparent font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-md flex items-center gap-1">✨ IA <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setShowImportModal(true)} className={`text-sm px-3 py-1.5 rounded-lg border font-bold transition flex items-center gap-1 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
               </div>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <QuittanceForm data={quittanceData} onChange={setQuittanceData} isDark={isDark} onAITrigger={handleAITrigger} />
             </div>
          </div>
          
          <div className={`flex-1 p-4 lg:p-8 flex flex-col overflow-hidden ${isDark ? 'bg-[#0f1419]' : 'bg-gray-100'}`}>
             <div className="flex-1 bg-white dark:bg-[#1a1f2e] rounded-2xl shadow-sm border border-gray-200 dark:border-[#2a3142] overflow-hidden flex flex-col">
                <div className={`p-3 border-b flex justify-between items-center bg-gray-50/50 dark:bg-[#151923]/50`}>
                   <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                   </div>
                   <span className="text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-2">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                     Prévisualisation en direct
                   </span>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex justify-center bg-gray-100/50 dark:bg-black/20">
                   <div className="w-full max-w-3xl bg-white shadow-xl p-8 lg:p-12 transition-all relative border border-gray-100" style={{ fontFamily: '"Times New Roman", serif', color: '#000' }}>
                      <div className="absolute top-0 left-0 w-full h-2" style={{ backgroundColor: selectedTemplate.primary }}></div>
                      
                      <h1 className="text-3xl font-black text-center underline uppercase tracking-wider mb-10" style={{ color: selectedTemplate.primary }}>
                         Quittance de Loyer
                      </h1>

                      <div className="border-2 p-6 mb-8 rounded-lg" style={{ borderColor: selectedTemplate.primary }}>
                         <div className="flex justify-between font-bold text-lg">
                            <p>Période : <span className="font-normal">{quittanceData.periode || '...'}</span></p>
                            <p>Date : <span className="font-normal">{quittanceData.dateEmission ? new Date(quittanceData.dateEmission).toLocaleDateString('fr-FR') : 'JJ/MM/AAAA'}</span></p>
                         </div>
                      </div>

                      <div className="text-lg leading-relaxed text-justify space-y-6">
                         <p>
                            Je soussigné(e) <strong style={{ color: selectedTemplate.primary }}>{quittanceData.bailleurName || '[Nom du Bailleur]'}</strong>, propriétaire du logement situé à <strong>{quittanceData.locataireAddress || '[Adresse du bien]'}</strong>,
                         </p>
                         <p>
                            Déclare avoir reçu de <strong style={{ color: selectedTemplate.primary }}>{quittanceData.locataireName || '[Nom du Locataire]'}</strong>, la somme de <strong>{(quittanceData.montant || 0).toLocaleString('fr-FR')} FCFA</strong> ({quittanceData.montantLettres || '[Montant en lettres]'} FCFA), au titre du loyer et des charges pour la période sus-indiquée.
                         </p>
                         <p className="italic text-gray-700">
                            Cette quittance est délivrée pour servir et valoir ce que de droit.
                         </p>
                      </div>
                      
                      <div className="mt-16 text-right font-bold" style={{ color: selectedTemplate.primary }}>
                         <p className="mb-4">Le Bailleur</p>
                         {quittanceData.signatureImage && (
                            <img src={quittanceData.signatureImage} alt="Signature" className="max-h-20 ml-auto object-contain mb-2" />
                         )}
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="mt-4 flex justify-end">
                <button onClick={() => setShowDownloadModal(true)} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition flex items-center gap-2">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                   Télécharger (PDF)
                </button>
             </div>
          </div>
        </div>
        
        <DownloadModal isOpen={showDownloadModal} onClose={() => setShowDownloadModal(false)} type="quittance" quittanceData={quittanceData} template={selectedTemplate} isDark={isDark} hasAccess={hasAccess} onPaymentSuccess={() => {}} currentUser={currentUser} onConsumeCredit={() => {}} />
      </div>
    );
  }

  // PAIE PAGE - Editor
  if (page === 'paie' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }

    const sb = parseFloat(paieData.salaireBase) || 0;
    const pt = parseFloat(paieData.primeTransport) || 0;
    const pl = parseFloat(paieData.primeLogement) || 0;
    const cnps = paieData.applyCNPS === 'oui' ? sb * 0.063 : 0;
    const net = sb + pt + pl - cnps;

    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
          <div className={`w-full lg:w-[450px] flex flex-col border-r ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'}`}>
             <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
               <h2 className="font-bold text-lg flex items-center gap-2"><span className="text-xl">💵</span> Éditeur Fiche de Paie</h2>
               <div className="flex gap-2">
                 <button onClick={() => setShowAIGenerator(true)} className="text-sm px-3 py-1.5 rounded-lg border border-transparent font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-md flex items-center gap-1">✨ IA <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setShowImportModal(true)} className={`text-sm px-3 py-1.5 rounded-lg border font-bold transition flex items-center gap-1 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
               </div>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <PaieForm data={paieData} onChange={setPaieData} isDark={isDark} onAITrigger={handleAITrigger} />
             </div>
          </div>
          
          <div className={`flex-1 p-4 lg:p-8 flex flex-col overflow-hidden ${isDark ? 'bg-[#0f1419]' : 'bg-gray-100'}`}>
             <div className="flex-1 bg-white dark:bg-[#1a1f2e] rounded-2xl shadow-sm border border-gray-200 dark:border-[#2a3142] overflow-hidden flex flex-col">
                <div className={`p-3 border-b flex justify-between items-center bg-gray-50/50 dark:bg-[#151923]/50`}>
                   <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                   </div>
                   <span className="text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-2">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                     Prévisualisation en direct
                   </span>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar flex justify-center bg-gray-100/50 dark:bg-black/20">
                   <div className="w-full max-w-3xl bg-white shadow-xl p-8 lg:p-12 transition-all relative border border-gray-100" style={{ fontFamily: 'Arial, sans-serif', color: '#000' }}>
                      
                      <h1 className="text-2xl font-black text-center text-white p-3 uppercase tracking-wider mb-8" style={{ backgroundColor: selectedTemplate.primary }}>
                         Bulletin de Paie
                      </h1>

                      <div className="flex justify-between gap-4 mb-6">
                         <div className="border border-gray-300 p-4 w-1/2 rounded text-sm">
                            <p className="font-bold text-gray-500 mb-2">EMPLOYEUR</p>
                            <p className="font-bold text-lg">{paieData.companyName || '[Nom Entreprise]'}</p>
                            <p>{paieData.companyAddress || '[Adresse]'}</p>
                            <p className="mt-2 text-gray-600">N° CNPS: {paieData.companyCNPS || 'N/A'}</p>
                         </div>
                         <div className="border border-gray-300 p-4 w-1/2 rounded text-sm">
                            <p className="font-bold text-gray-500 mb-2">EMPLOYÉ(E)</p>
                            <p className="font-bold text-lg text-blue-900">{paieData.employeeName || '[Nom Employé]'}</p>
                            <p>Poste : {paieData.employeeJob || '[Poste]'}</p>
                            <p className="mt-2 text-gray-600">Matricule : {paieData.employeeId || 'N/A'}</p>
                         </div>
                      </div>

                      <div className="font-bold text-lg mb-6 border-b pb-2">
                         Période : {paieData.periode || '[Mois / Année]'}
                      </div>

                      <table className="w-full text-sm border-collapse mb-8">
                         <thead>
                            <tr className="bg-gray-100 border border-gray-300">
                               <th className="p-2 text-left border border-gray-300">Désignation</th>
                               <th className="p-2 text-right border border-gray-300">Gains (FCFA)</th>
                               <th className="p-2 text-right border border-gray-300">Retenues (FCFA)</th>
                            </tr>
                         </thead>
                         <tbody>
                            <tr>
                               <td className="p-2 border border-gray-300 font-bold">Salaire de Base</td>
                               <td className="p-2 text-right border border-gray-300">{sb.toLocaleString('fr-FR')}</td>
                               <td className="p-2 text-right border border-gray-300"></td>
                            </tr>
                            <tr>
                               <td className="p-2 border border-gray-300">Prime de Transport</td>
                               <td className="p-2 text-right border border-gray-300">{pt.toLocaleString('fr-FR')}</td>
                               <td className="p-2 text-right border border-gray-300"></td>
                            </tr>
                            <tr>
                               <td className="p-2 border border-gray-300">Prime de Logement</td>
                               <td className="p-2 text-right border border-gray-300">{pl.toLocaleString('fr-FR')}</td>
                               <td className="p-2 text-right border border-gray-300"></td>
                            </tr>
                            <tr>
                               <td className="p-2 border border-gray-300 text-red-600">Retenue CNPS (6.3%)</td>
                               <td className="p-2 text-right border border-gray-300"></td>
                               <td className="p-2 text-right border border-gray-300 text-red-600">{cnps.toLocaleString('fr-FR')}</td>
                            </tr>
                         </tbody>
                      </table>
                      
                      <div className="text-right border-t-2 pt-4" style={{ borderColor: selectedTemplate.primary }}>
                         <p className="text-sm text-gray-500 font-bold mb-1">NET À PAYER</p>
                         <p className="text-3xl font-black" style={{ color: selectedTemplate.primary }}>
                            {net.toLocaleString('fr-FR')} FCFA
                         </p>
                      </div>

                      <div className="mt-16 text-right font-bold text-sm">
                         <p className="mb-4">Signature de l'Employeur</p>
                         {paieData.signatureImage && (
                            <img src={paieData.signatureImage} alt="Signature" className="max-h-20 ml-auto object-contain mb-2" />
                         )}
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="mt-4 flex justify-end">
                <button onClick={() => setShowDownloadModal(true)} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition flex items-center gap-2">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                   Télécharger (PDF)
                </button>
             </div>
          </div>
        </div>
        
        <DownloadModal isOpen={showDownloadModal} onClose={() => setShowDownloadModal(false)} type="paie" paieData={paieData} template={selectedTemplate} isDark={isDark} hasAccess={hasAccess} onPaymentSuccess={() => {}} currentUser={currentUser} onConsumeCredit={() => {}} />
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
               <div className="flex gap-2">
                 <button onClick={() => setShowAIGenerator(true)} className="text-sm px-3 py-1.5 rounded-lg border border-transparent font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-md flex items-center gap-1">✨ IA <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setShowImportModal(true)} className={`text-sm px-3 py-1.5 rounded-lg border font-bold transition flex items-center gap-1 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
               </div>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <AttestationForm data={attestationData} onChange={setAttestationData} isDark={isDark} onAITrigger={handleAITrigger} />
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
                  <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-12 relative transition-all text-gray-900" style={{ fontFamily: '"Inter", sans-serif' }}>
                     <div className="text-right mb-12">
                       <p>{new Date(attestationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                     </div>
                     <div className="text-center font-bold text-xl mb-8 uppercase" style={{ color: selectedTemplate.primary }}>
                       Objet : {attestationData.subject || 'Attestation'}
                     </div>
                     <div className="whitespace-pre-wrap flex-1 text-justify leading-relaxed">
                       {attestationData.content || 'Commencez à taper votre attestation pour voir l\'aperçu ici...'}
                     </div>
                     <div className="text-right mt-16 font-bold" style={{ color: selectedTemplate.primary }}>
                       Signature<br/><br/>
                       {attestationData.signatureImage && (
                          <img src={attestationData.signatureImage} alt="Signature" className="max-h-20 ml-auto object-contain mb-2" />
                       )}
                       {attestationData.signature || attestationData.senderName || 'Votre Nom'}
                     </div>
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
               <div className="flex gap-2">
                 <button onClick={() => setShowAIGenerator(true)} className="text-sm px-3 py-1.5 rounded-lg border border-transparent font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-md flex items-center gap-1">✨ IA <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setShowImportModal(true)} className={`text-sm px-3 py-1.5 rounded-lg border font-bold transition flex items-center gap-1 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer <span className="bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                 <button onClick={() => setSelectedTemplate(null)} className={`text-sm px-3 py-1.5 rounded-lg border transition ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>Retour</button>
               </div>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <ResiliationForm data={resiliationData} onChange={setResiliationData} isDark={isDark} onAITrigger={handleAITrigger} />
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
                  <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl flex flex-col p-12 relative transition-all text-gray-900" style={{ fontFamily: '"Inter", sans-serif' }}>
                     <div className="text-right mb-12">
                       <p>{new Date(resiliationData.date || Date.now()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                     </div>
                     <div className="font-bold text-xl mb-8" style={{ color: selectedTemplate.primary }}>
                       Objet : {resiliationData.subject || 'Résiliation d\'abonnement'}
                     </div>
                     <div className="whitespace-pre-wrap flex-1 text-justify leading-relaxed">
                       {resiliationData.content || 'Commencez à taper votre lettre de résiliation pour voir l\'aperçu ici...'}
                     </div>
                     <div className="text-right mt-16 font-bold" style={{ color: selectedTemplate.primary }}>
                       Signature<br/><br/>
                       {resiliationData.signature || resiliationData.senderName || 'Votre Nom'}
                     </div>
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


  // LETTRE PAGE - Template Selection
  if (page === 'lettre' && !selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f2e] to-[#0f1419]' : 'bg-gradient-to-br from-blue-50 via-white to-sky-50'}`}>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className={`text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Lettre de <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">Motivation</span>
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>12 modèles avec aperçu et export PDF/Word</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {lettreTemplates.map((template, idx) => (
              <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -8 }} onClick={() => { if (template.isPro && !hasAccess) { setShowDownloadModal(true); } else { setSelectedTemplate(template); } }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-2xl transition-all">
                  <TemplatePreview template={template} type="lettre" size="md" />
                  {template.isPro && (
                     <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        PRO
                     </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <button className="w-full py-2 bg-white text-gray-900 rounded-lg font-semibold">{template.isPro && !hasAccess ? 'Débloquer PRO' : 'Utiliser ce template'}</button>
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

  // LETTRE PAGE - Editor
  if (page === 'lettre' && selectedTemplate) {
    if (!currentUser) { setAuthPage('login'); return null; }
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        

        <div className="max-w-6xl mx-auto px-6 py-8">
          <AnimatePresence mode="wait">
            {lettreTab === 'coordonnees' && (
              <motion.div key="coordonnees" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`rounded-2xl p-8 border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h2 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>Vos coordonnées</h2>
                <div className="space-y-5">
                  <div><label className={labelClass}>Prénom et Nom *</label><input type="text" placeholder="ex: Kouamé KONÉ" value={lettreData.senderName} onChange={(e) => setLettreData({ ...lettreData, senderName: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Adresse</label><input type="text" placeholder="ex: Cocody, Rue des Jardins" value={lettreData.senderAddress} onChange={(e) => setLettreData({ ...lettreData, senderAddress: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Ville</label><input type="text" placeholder="ex: Abidjan" value={lettreData.senderCity} onChange={(e) => setLettreData({ ...lettreData, senderCity: e.target.value })} className={inputClass} /></div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div><label className={labelClass}>Téléphone</label><input type="tel" placeholder="ex: +225 07 00 00 00 00" value={lettreData.senderPhone} onChange={(e) => setLettreData({ ...lettreData, senderPhone: e.target.value })} className={inputClass} /></div>
                    <div><label className={labelClass}>Email</label><input type="email" placeholder="ex: kouame.kone@gmail.com" value={lettreData.senderEmail} onChange={(e) => setLettreData({ ...lettreData, senderEmail: e.target.value })} className={inputClass} /></div>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3 justify-between">
                  <div className="flex gap-3">
                    <button onClick={() => setShowAIGenerator(true)} className="px-6 py-3 rounded-lg font-bold transition text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-lg shadow-indigo-500/30 flex items-center gap-2">✨ Générer avec l'IA <span className="bg-amber-400 text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                    <button onClick={() => setShowImportModal(true)} className={`px-6 py-3 rounded-lg font-bold transition border flex items-center gap-2 ${isDark ? 'border-gray-700 text-gray-300 hover:bg-[#2a3142]' : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm'}`}>📤 Importer document <span className="bg-amber-400 text-white text-[10px] px-2 py-0.5 rounded uppercase tracking-wider ml-1 shadow-sm">PRO</span></button>
                    <button onClick={() => setShowLettrePreview(true)} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-700'}`}>👁️ Aperçu</button>
                  </div>
                  <button onClick={() => setLettreTab('destinataire')} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white">Suivant : Destinataire →</button>
                </div>
              </motion.div>
            )}

            {lettreTab === 'destinataire' && (
              <motion.div key="destinataire" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`rounded-2xl p-8 border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h2 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>Informations sur le destinataire</h2>
                <div className="space-y-5">
                  <div><label className={labelClass}>Nom de l'entreprise *</label><input type="text" placeholder="ex: MTN Côte d'Ivoire, BNI, Cabinet ABC..." value={lettreData.companyName} onChange={(e) => setLettreData({ ...lettreData, companyName: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Nom du recruteur (optionnel)</label><input type="text" placeholder="ex: M. COULIBALY, Mme BAMBA..." value={lettreData.recruiterName} onChange={(e) => setLettreData({ ...lettreData, recruiterName: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Adresse de l'entreprise</label><input type="text" placeholder="ex: Plateau, Avenue Noguès" value={lettreData.companyAddress} onChange={(e) => setLettreData({ ...lettreData, companyAddress: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Ville de l'entreprise</label><input type="text" placeholder="ex: Abidjan" value={lettreData.companyCity} onChange={(e) => setLettreData({ ...lettreData, companyCity: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>Objet de la lettre * <AITrigger fieldName="Sujet de la lettre" onClick={handleAITrigger} /></label><input type="text" placeholder="ex: Candidature au poste de Comptable Réf. 2024/001" value={lettreData.letterSubject} onChange={(e) => setLettreData({ ...lettreData, letterSubject: e.target.value })} className={inputClass} /></div>
                </div>
                <div className="mt-8 flex justify-between">
                  <button onClick={() => setLettreTab('coordonnees')} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}>← Précédent</button>
                  <button onClick={() => setLettreTab('contenu')} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white">Suivant : Contenu →</button>
                </div>
              </motion.div>
            )}

            {lettreTab === 'contenu' && (
              <motion.div key="contenu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`rounded-2xl p-8 border ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h2 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>Contenu de votre lettre</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Introduction <AITrigger fieldName="Points clés à mentionner" onClick={handleAITrigger} /></h3>
                    <p className={`text-sm mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Présentez-vous et expliquez la raison de votre candidature.</p>
                    <textarea rows="4" placeholder="ex: Suite à votre annonce parue sur le site de votre entreprise..." value={lettreData.introduction} onChange={(e) => setLettreData({ ...lettreData, introduction: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Paragraphe 1 — Vos compétences et expériences <AITrigger fieldName="Points clés à mentionner" onClick={handleAITrigger} /></h3>
                    <p className={`text-sm mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Mettez en avant vos compétences clés et réalisations pertinentes.</p>
                    <textarea rows="4" placeholder="ex: Au cours de mes [X] années d'expérience..." value={lettreData.paragraph1} onChange={(e) => setLettreData({ ...lettreData, paragraph1: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Paragraphe 2 — Votre motivation pour cette entreprise</h3>
                    <p className={`text-sm mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Expliquez pourquoi vous voulez rejoindre cette entreprise en particulier.</p>
                    <textarea rows="4" placeholder="ex: Votre entreprise est reconnue pour..." value={lettreData.paragraph2} onChange={(e) => setLettreData({ ...lettreData, paragraph2: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Paragraphe 3 — Apport pour l'entreprise (optionnel)</h3>
                    <p className={`text-sm mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Ce que vous pouvez apporter concrètement au poste.</p>
                    <textarea rows="4" placeholder="ex: En intégrant votre équipe..." value={lettreData.paragraph3} onChange={(e) => setLettreData({ ...lettreData, paragraph3: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>Conclusion et disponibilité</h3>
                    <p className={`text-sm mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Exprimez votre disponibilité pour un entretien.</p>
                    <textarea rows="4" placeholder="ex: Disponible immédiatement, je serais ravi(e)..." value={lettreData.conclusion} onChange={(e) => setLettreData({ ...lettreData, conclusion: e.target.value })} className={inputClass} />
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3 justify-between">
                  <button onClick={() => setLettreTab('destinataire')} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}>← Précédent</button>
                  <div className="flex gap-3">
                    <button onClick={() => setShowLettrePreview(true)} className={`px-6 py-3 rounded-lg font-semibold transition ${isDark ? 'bg-[#2a3142] hover:bg-[#3a4152] text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-700'}`}>👁️ Aperçu</button>
                    <button onClick={() => setShowDownloadModal(true)} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg font-semibold hover:shadow-lg transition text-white flex items-center gap-2">
                      ️ Exporter PDF/Word
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <LettrePreviewModal isOpen={showLettrePreview} onClose={() => setShowLettrePreview(false)} lettreData={lettreData} template={selectedTemplate} isDark={isDark} />
        <DownloadModal isOpen={showDownloadModal} onClose={() => { setShowDownloadModal(false); if (currentUser) { const subData = JSON.parse(localStorage.getItem(`sub_${currentUser.email}`) || '{}'); const docCredit = parseInt(localStorage.getItem(`docCredit_${currentUser.email}`) || '0'); setHasAccess((subData.expiresAt && new Date(subData.expiresAt) > new Date()) || docCredit > 0); } }} type="lettre" cvData={cvData} lettreData={lettreData} template={selectedTemplate} isDark={isDark} hasAccess={hasAccess} onPaymentSuccess={handlePaymentSuccess} currentUser={currentUser} onConsumeCredit={consumeCredit} />
      </div>
    );
  }

  // LIBRARY PAGE
  if (page === 'library') {
    if (!currentUser) { setAuthPage('login'); return null; }
    const savedDocs = JSON.parse(localStorage.getItem(`sweetodocs-library-${currentUser.email}`) || '[]');
    
    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
        
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className={`text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Ma Bibliothèque</h1>
              <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Retrouvez et modifiez tous vos documents sauvegardés.</p>
            </div>
          </div>
          
          {savedDocs.length === 0 ? (
            <div className={`text-center py-20 rounded-2xl border-2 border-dashed ${isDark ? 'border-[#2a3142] text-gray-500' : 'border-gray-200 text-gray-400'}`}>
              <div className="text-6xl mb-4">📂</div>
              <h3 className="text-xl font-semibold mb-2">Votre bibliothèque est vide</h3>
              <p>Commencez par créer un CV ou une Lettre de motivation et cliquez sur "Sauvegarder".</p>
              <button onClick={() => setPage('home')} className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">Créer un document</button>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {savedDocs.map((doc, idx) => (
                <motion.div key={doc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className={`group relative rounded-xl overflow-hidden border shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col ${isDark ? 'bg-[#1a1f2e] border-[#2a3142]' : 'bg-white border-gray-200'}`} onClick={() => { if (doc.type === 'cv') setCvData(doc.data); else setLettreData(doc.data); setSelectedTemplate(doc.template); setPage(doc.type); }}>
                  <div className={`h-32 flex items-center justify-center text-5xl ${isDark ? 'bg-[#0f1419]' : 'bg-gray-50'}`}>
                    {doc.type === 'cv' ? '📄' : '✉️'}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${doc.type === 'cv' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>{doc.type}</span>
                    </div>
                    <h3 className="font-bold text-lg mb-1 truncate" title={doc.name}>{doc.name}</h3>
                    <p className={`text-xs mt-auto ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Modifié le {new Date(doc.lastModified).toLocaleDateString('fr-FR')} à {new Date(doc.lastModified).toLocaleTimeString('fr-FR', {hour: '2-digit', minute:'2-digit'})}</p>
                  </div>
                  <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
  };

  return (
    <div className={`flex h-screen overflow-hidden ${isDark ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <TopHeader />
        <main className="flex-1 flex overflow-hidden">
          <div className="flex-1 overflow-y-auto relative">
            {renderPageContent()}
          </div>
          {showAIGenerator && (
            <div className={`w-[350px] flex-shrink-0 shadow-[-10px_0_30px_rgba(0,0,0,0.1)] z-40 relative`}>
              <AICompanion 
                isDark={isDark} 
                docType={page} 
                formData={getCurrentData()} 
                onApplyData={handleAIGenerate} 
                onClose={() => setShowAIGenerator(false)} 
                prefillMention={activeAITarget}
                clearPrefill={() => setActiveAITarget(null)}
              />
            </div>
          )}
        </main>
      </div>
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
        type={page} 
        cvData={cvData} 
        lettreData={lettreData} 
        attestationData={attestationData}
        resiliationData={resiliationData}
        factureData={factureData}
        quittanceData={quittanceData}
        paieData={paieData}
        bailData={bailData}
        travailData={travailData}
        statutsData={statutsData}
        template={selectedTemplate} 
        isDark={isDark} 
        hasAccess={hasAccess} 
        onPaymentSuccess={handlePaymentSuccess} 
        currentUser={currentUser} 
        onConsumeCredit={consumeCredit} 
      />
      <OnboardingTour 
        isOpen={showTour} 
        onClose={() => { setShowTour(false); localStorage.setItem('hasSeenTourV2', 'true'); }} 
        isDark={isDark} 
      />
    </div>
  );
};
