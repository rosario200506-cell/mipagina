
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMsg = message.trim();
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setMessage('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `Eres el Asistente Experto de Marca X. Tu objetivo es ayudar a los clientes a comprar la freidora de aire Marca X que está en oferta por fin de año. 
          Enfatiza que el stock se está agotando (quedan 12 unidades) y que hay beneficios exclusivos con la Tarjeta X (12 cuotas sin interés y 50% de descuento total).
          Si preguntan por recetas, da una receta rápida y saludable ideal para Navidad usando la freidora. 
          Tono: Profesional, amable, persuasivo y navideño. Responde siempre en español.`,
        }
      });

      const botText = response.text || "Lo siento, tuve un problema al procesar tu consulta. ¡Pero no te pierdas la oferta!";
      setChatHistory(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error(error);
      setChatHistory(prev => [...prev, { role: 'bot', text: "¡Hola! No pude conectar en este momento, pero te aseguro que nuestra freidora es la mejor opción para tu cena navideña. ¿Tienes alguna duda específica sobre la promoción del 50%?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-[60]">
      {isOpen ? (
        <div className="bg-white w-[350px] md:w-[400px] h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-red-700 p-4 text-white flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div>
                <p className="font-bold">Asistente Marca X</p>
                <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Experto en Recetas y Ofertas</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          {/* Chat area */}
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50">
            <div className="bg-red-50 p-4 rounded-2xl rounded-tl-none border border-red-100 text-sm">
              ¡Hola! Soy tu asistente navideño de Marca X. 🎄 ¿Quieres saber cómo preparar una cena saludable o tienes dudas sobre nuestra liquidación de stock? 
              <br/><br/>
              <strong>¡Recuerda que solo quedan 12 unidades al 50%!</strong>
            </div>
            {chatHistory.map((chat, idx) => (
              <div key={idx} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                  chat.role === 'user' 
                  ? 'bg-gray-900 text-white rounded-tr-none' 
                  : 'bg-white shadow-sm border border-gray-100 rounded-tl-none'
                }`}>
                  {chat.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white shadow-sm border border-gray-100 p-3 rounded-2xl animate-pulse text-xs text-gray-400">
                  Escribiendo...
                </div>
              </div>
            )}
          </div>

          {/* Input area */}
          <div className="p-4 bg-white border-t border-gray-100 flex items-center space-x-2">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pregunta por recetas u ofertas..."
              className="flex-grow py-3 px-4 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50"
            />
            <button 
              onClick={handleSend}
              disabled={isTyping}
              className="bg-red-700 text-white p-3 rounded-xl hover:bg-red-800 disabled:opacity-50 transition-colors"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative"
        >
          <div className="absolute -top-12 right-0 bg-gray-900 text-white text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-bold shadow-xl border border-white/10">
            ¿Necesitas ayuda con tu regalo?
          </div>
          <div className="w-16 h-16 bg-red-700 rounded-full shadow-[0_10px_30px_rgba(185,28,28,0.5)] flex items-center justify-center text-white text-2xl hover:scale-110 active:scale-95 transition-all">
             <i className="fa-solid fa-comment-dots"></i>
          </div>
        </button>
      )}
    </div>
  );
};

export default Assistant;
