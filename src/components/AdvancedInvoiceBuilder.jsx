import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const A4_WIDTH = 800;
const A4_HEIGHT = 1131;

const AdvancedInvoiceBuilder = ({ isDark }) => {
  const [bgImage, setBgImage] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const canvasRef = useRef(null);

  const handleBgUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setBgImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const addBlock = (type) => {
    const newBlock = {
      id: Date.now().toString(),
      type,
      x: 50,
      y: 50,
      content: type === 'text' ? 'Double-cliquez pour éditer' : 
               type === 'table' ? [{ desc: 'Service', price: '100' }] : '',
      style: { fontSize: 16, fontWeight: 'normal', color: '#000000', width: 200 }
    };
    setBlocks([...blocks, newBlock]);
    setSelectedBlockId(newBlock.id);
  };

  const updateBlock = (id, newProps) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, ...newProps } : b));
  };

  const removeBlock = (id) => {
    setBlocks(blocks.filter(b => b.id !== id));
    setSelectedBlockId(null);
  };

  const handlePrint = () => {
    setSelectedBlockId(null);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className={`flex flex-col h-full w-full ${isDark ? 'bg-[#0b0e14] text-white' : 'bg-gray-100 text-gray-900'}`}>
      
      {/* Toolbar */}
      <div className={`p-4 flex gap-4 items-center justify-between border-b ${isDark ? 'bg-[#151923] border-[#2a3142]' : 'bg-white border-gray-200'} print:hidden`}>
        <div className="flex gap-2">
          <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            Upload Facture / Fond
            <input type="file" accept="image/*" className="hidden" onChange={handleBgUpload} />
          </label>
          <button onClick={() => addBlock('text')} className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2">
            <span>+</span> Texte
          </button>
          <button onClick={() => addBlock('table')} className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2">
            <span>+</span> Tableau (Items)
          </button>
        </div>

        <div className="flex gap-2">
           {selectedBlockId && (
             <button onClick={() => removeBlock(selectedBlockId)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
               Supprimer
             </button>
           )}
           <button onClick={handlePrint} className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg transition flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            Imprimer / PDF
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-auto p-8 flex justify-center custom-scrollbar" onClick={() => setSelectedBlockId(null)}>
        
        {/* Canvas */}
        <div 
          ref={canvasRef}
          className="relative bg-white shadow-2xl print:shadow-none print:m-0 print:p-0 transition-transform origin-top"
          style={{ width: A4_WIDTH, height: A4_HEIGHT, backgroundImage: bgImage ? `url(${bgImage})` : 'none', backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}
          onClick={(e) => e.stopPropagation()}
        >
          {blocks.map(block => (
            <motion.div
              key={block.id}
              drag
              dragMomentum={false}
              onDragEnd={(e, info) => {
                // Approximate bounding to keep elements roughly inside
                let newX = block.x + info.offset.x;
                let newY = block.y + info.offset.y;
                updateBlock(block.id, { x: newX, y: newY });
              }}
              style={{
                position: 'absolute',
                left: block.x,
                top: block.y,
                width: block.style.width,
                zIndex: selectedBlockId === block.id ? 10 : 1,
              }}
              className={`${selectedBlockId === block.id ? 'ring-2 ring-blue-500 ring-offset-2 border border-dashed border-blue-400 bg-white/10' : 'hover:ring-1 hover:ring-gray-300'} cursor-move group transition-shadow`}
              onClick={(e) => { e.stopPropagation(); setSelectedBlockId(block.id); }}
            >
              
              {block.type === 'text' && (
                <textarea
                  value={block.content}
                  onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                  style={{ fontSize: block.style.fontSize, fontWeight: block.style.fontWeight, color: block.style.color }}
                  className="w-full bg-transparent border-none outline-none resize-none overflow-hidden text-black"
                  rows={block.content.split('\n').length}
                />
              )}

              {block.type === 'table' && (
                <div className="w-full bg-white/90 rounded border border-gray-200 shadow-sm">
                  <table className="w-full text-sm text-black">
                    <thead>
                      <tr className="border-b bg-gray-50/80">
                        <th className="p-2 text-left">Description</th>
                        <th className="p-2 text-right">Prix</th>
                      </tr>
                    </thead>
                    <tbody>
                      {block.content.map((row, idx) => (
                        <tr key={idx} className="border-b last:border-0 hover:bg-gray-50/50 transition-colors">
                          <td className="p-2">
                            <input value={row.desc} onChange={(e) => {
                              const newContent = [...block.content];
                              newContent[idx].desc = e.target.value;
                              updateBlock(block.id, { content: newContent });
                            }} className="w-full bg-transparent outline-none" placeholder="Service..." />
                          </td>
                          <td className="p-2 text-right">
                            <input value={row.price} onChange={(e) => {
                              const newContent = [...block.content];
                              newContent[idx].price = e.target.value;
                              updateBlock(block.id, { content: newContent });
                            }} className="w-full text-right bg-transparent outline-none" placeholder="0" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button onClick={() => {
                    updateBlock(block.id, { content: [...block.content, { desc: 'Nouveau', price: '0' }] });
                  }} className="w-full py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 transition print:hidden">
                    + Ajouter Ligne
                  </button>
                </div>
              )}

              {/* Resizer Handle */}
              {selectedBlockId === block.id && (
                <div 
                  className="absolute -right-2 -bottom-2 w-5 h-5 bg-blue-600 border-2 border-white rounded-full cursor-nwse-resize shadow-md print:hidden flex items-center justify-center"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    const startX = e.clientX;
                    const startWidth = block.style.width;
                    const onMove = (moveEvent) => {
                      updateBlock(block.id, { style: { ...block.style, width: Math.max(100, startWidth + (moveEvent.clientX - startX)) } });
                    };
                    const onUp = () => {
                      window.removeEventListener('pointermove', onMove);
                      window.removeEventListener('pointerup', onUp);
                    };
                    window.addEventListener('pointermove', onMove);
                    window.addEventListener('pointerup', onUp);
                  }}
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body * { visibility: hidden; }
          .print\\:hidden { display: none !important; }
          
          /* The element that contains the canvas */
          .relative.bg-white { 
            visibility: visible; 
            position: absolute;
            left: 0;
            top: 0;
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .relative.bg-white * { visibility: visible; }
          
          @page { size: auto; margin: 0mm; }
        }
      `}} />
    </div>
  );
};

export default AdvancedInvoiceBuilder;
