import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

const AICompanion = ({ isDark, docType, formData, onApplyData, onClose, prefillMention, clearPrefill }) => {
  const [messages, setMessages] = useState([
    { role: 'ai', content: `Bonjour ! Je suis votre assistant IA pour ce document. Comment puis-je vous aider ? (Tapez @ pour mentionner un champ)` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionFilter, setMentionFilter] = useState('');
  const [cursorPos, setCursorPos] = useState(0);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const getFormSchema = () => {
    switch (docType) {
      case 'cv':
        return [
          { id: 'role', label: 'Votre Métier' },
          { id: 'experience', label: 'Expériences (en bref)' },
          { id: 'education', label: 'Diplômes' },
        ];
      case 'lettre':
        return [
          { id: 'subject', label: 'Sujet de la lettre' },
          { id: 'points', label: 'Points clés à mentionner' },
        ];
      case 'facture':
        return [
          { id: 'client', label: 'Nom du client' },
          { id: 'services', label: 'Services facturés' },
          { id: 'amount', label: 'Montant total' },
        ];
      case 'attestation':
        return [
          { id: 'employee', label: 'Nom de l\'employé' },
          { id: 'role', label: 'Poste occupé' },
          { id: 'duration', label: 'Date de début' },
        ];
      case 'resiliation':
        return [
          { id: 'service', label: 'Service à résilier' },
          { id: 'contractNum', label: 'Numéro de contrat' },
        ];
      case 'quittance':
        return [
          { id: 'tenant', label: 'Nom du locataire' },
          { id: 'amount', label: 'Montant du loyer' },
          { id: 'month', label: 'Mois concerné' },
        ];
      case 'paie':
        return [
          { id: 'employee', label: 'Nom du salarié' },
          { id: 'role', label: 'Poste' },
          { id: 'baseSalary', label: 'Salaire de base' },
        ];
      case 'bail':
        return [
          { id: 'tenant', label: 'Nom du locataire' },
          { id: 'property', label: 'Type de bien' },
          { id: 'rent', label: 'Loyer mensuel' },
        ];
      case 'travail':
        return [
          { id: 'employee', label: 'Nom de l\'employé' },
          { id: 'contractType', label: 'Type de contrat' },
          { id: 'role', label: 'Poste et salaire' },
        ];
      case 'statuts':
        return [
          { id: 'company', label: 'Nom de l\'entreprise' },
          { id: 'capital', label: 'Capital social' },
          { id: 'activity', label: 'Activité principale' },
        ];
      default:
        return [
          { id: 'description', label: 'Description' }
        ];
    }
  };

  const schema = getFormSchema();

  // Handle prefill mention from clicking an AITrigger button
  useEffect(() => {
    if (prefillMention) {
      // Set the input to the mentioned field
      setInput(`@${prefillMention} `);
      
      // Auto-focus input
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          const len = `@${prefillMention} `.length;
          inputRef.current.selectionStart = len;
          inputRef.current.selectionEnd = len;
        }
      }, 50);
      
      // Clear the prefill trigger so it can be triggered again later
      if (clearPrefill) clearPrefill();
    }
  }, [prefillMention, clearPrefill]);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle typing and @ detection
  const handleInputChange = (e) => {
    const val = e.target.value;
    setInput(val);
    
    // Check if the user is typing an @ mention
    const currentCursor = e.target.selectionStart;
    setCursorPos(currentCursor);
    
    const textBeforeCursor = val.slice(0, currentCursor);
    const lastAtSymbolMatch = textBeforeCursor.match(/@(\w*)$/);
    
    if (lastAtSymbolMatch) {
      setShowMentions(true);
      setMentionFilter(lastAtSymbolMatch[1].toLowerCase());
    } else {
      setShowMentions(false);
    }
  };

  const insertMention = (fieldLabel) => {
    const textBeforeCursor = input.slice(0, cursorPos);
    const textAfterCursor = input.slice(cursorPos);
    
    // Replace the @xxx with @FieldLabel 
    const newTextBeforeCursor = textBeforeCursor.replace(/@\w*$/, `@${fieldLabel} `);
    
    setInput(newTextBeforeCursor + textAfterCursor);
    setShowMentions(false);
    
    // Focus back on input
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.selectionStart = newTextBeforeCursor.length;
        inputRef.current.selectionEnd = newTextBeforeCursor.length;
      }
    }, 10);
  };

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setShowMentions(false);
    setLoading(true);

    try {
      // Strip large base64 images from formData to avoid hitting token limits
      const cleanData = { ...formData };
      ['photo', 'signatureImage', 'signature'].forEach(key => {
        if (cleanData[key] && typeof cleanData[key] === 'string' && cleanData[key].startsWith('data:image')) {
          cleanData[key] = '[Image Data Omitted]';
        }
      });

      const { data, error } = await supabase.functions.invoke('chat-assistant', {
        body: { 
          messages: newMessages.slice(1).map(m => ({
            ...m,
            role: m.role === 'ai' ? 'assistant' : m.role
          })), // Exclude the initial greeting and map 'ai' to 'assistant'
          docType, 
          schema, 
          currentData: cleanData 
        }
      });

      if (error) throw error;
      
      setMessages([...newMessages, { role: 'ai', content: data.reply }]);
    } catch (err) {
      console.error('Error with AI Companion:', err);
      setMessages([...newMessages, { role: 'ai', content: 'Désolé, une erreur s\'est produite. Veuillez réessayer.' }]);
    } finally {
      setLoading(false);
    }
  };

  const filteredFields = schema.filter(f => 
    f.label.toLowerCase().includes(mentionFilter)
  );

  return (
    <div className={`flex flex-col h-full border-l ${isDark ? 'border-[#2a3142] bg-[#151923]' : 'border-gray-200 bg-white'}`}>
      {/* Header */}
      <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm shadow-md">
            ✨
          </div>
          <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Assistant IA</h3>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-2 ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : isDark 
                  ? 'bg-[#1e2332] text-gray-200 rounded-bl-none border border-[#2a3142]' 
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
            }`}>
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className={`rounded-2xl px-4 py-3 rounded-bl-none flex gap-1 ${isDark ? 'bg-[#1e2332] border border-[#2a3142]' : 'bg-gray-100'}`}>
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area with Mention Dropdown */}
      <div className={`p-4 border-t relative ${isDark ? 'border-[#2a3142]' : 'border-gray-200'}`}>
        
        <AnimatePresence>
          {showMentions && filteredFields.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className={`absolute bottom-full mb-2 left-4 right-4 rounded-xl shadow-2xl overflow-hidden border ${
                isDark ? 'bg-[#1e2332] border-[#2a3142]' : 'bg-white border-gray-200'
              }`}
            >
              <div className={`px-3 py-2 text-xs font-semibold ${isDark ? 'bg-[#151923] text-gray-400' : 'bg-gray-50 text-gray-500'}`}>
                Mentionner un champ
              </div>
              <div className="max-h-48 overflow-y-auto">
                {filteredFields.map(field => (
                  <button
                    key={field.id}
                    onClick={() => insertMention(field.label)}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
                      isDark ? 'text-gray-300 hover:bg-[#2a3142]' : 'text-gray-700 hover:bg-indigo-50'
                    }`}
                  >
                    <span>{field.label}</span>
                    <span className="text-xs opacity-50">@{field.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSendMessage} className="relative">
          <textarea
            ref={inputRef}
            className={`w-full rounded-xl pl-4 pr-12 py-3 focus:outline-none resize-none min-h-[50px] max-h-[120px] ${
              isDark ? 'bg-[#0b0e14] text-white border border-[#2a3142] focus:border-indigo-500' : 'bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-300'
            }`}
            placeholder="Posez une question ou tapez @..."
            value={input}
            onChange={handleInputChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (!showMentions) handleSendMessage(e);
              }
            }}
            rows={1}
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 bottom-2 p-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 disabled:bg-gray-400 hover:bg-indigo-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AICompanion;
