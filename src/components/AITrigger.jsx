import React from 'react';

const AITrigger = ({ fieldName, onClick }) => {
  return (
    <button 
      onClick={(e) => { 
        e.preventDefault(); 
        onClick(fieldName); 
      }} 
      className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 text-indigo-600 dark:text-indigo-400 hover:from-indigo-200 hover:to-purple-200 dark:hover:from-indigo-800 dark:hover:to-purple-800 hover:scale-110 transition-all shadow-sm"
      title={`Demander à l'IA pour le champ: ${fieldName}`}
    >
      ✨
    </button>
  );
};

export default AITrigger;
