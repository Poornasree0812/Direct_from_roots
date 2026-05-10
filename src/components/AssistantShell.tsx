import React, { useState, useEffect, useCallback } from 'react';
import { Mic, Globe, Info, Volume2, Languages, VolumeX } from 'lucide-react';
import { Button } from '../components/Button';
import { cn } from '../lib/utils';
import { Language } from '../lib/i18n';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { GoogleGenAI } from "@google/genai";

/**
 * AssistantShell.
 * Provides the UI hub for Multilingual switching and Voice Assistant logic.
 * Uses Web Speech API for STT and TTS, and Gemini for intelligence.
 */
export function AssistantShell() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useI18n();
  const [isListening, setIsListening] = useState(false);
  const [lastSpeech, setLastSpeech] = useState('');
  const [assistantReply, setAssistantReply] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const ai = new GoogleGenAI({ apiKey: (process.env as any).GEMINI_API_KEY });

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    setAssistantReply(text);
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to map languages to BCP-47 tags
    const langMap: Record<Language, string> = {
      English: 'en-US',
      Telugu: 'te-IN',
      Hindi: 'hi-IN',
      Marathi: 'mr-IN',
      Tamil: 'ta-IN',
      Kannada: 'kn-IN'
    };
    utterance.lang = langMap[lang] || 'en-US';
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  }, [lang]);

  const handleVoiceCommand = async (command: string) => {
    const cmd = command.toLowerCase();
    
    if (cmd.includes('marketplace') || cmd.includes('buy') || cmd.includes('market')) {
      speak("Opening marketplace");
      navigate('/marketplace');
    } else if (cmd.includes('dashboard') || cmd.includes('farmer') || cmd.includes('home')) {
      speak("Going to dashboard");
      navigate('/farmer');
    } else if (cmd.includes('cart') || cmd.includes('basket')) {
      speak("Checking your basket");
      navigate('/cart');
    } else {
      // Primary: Gemini AI
      try {
        const result = await ai.models.generateContent({
           model: 'gemini-3-flash-preview',
           contents: command,
           config: {
             systemInstruction: `You are the Roots Assistant, a friendly and helpful guide for an Indian agri-tech platform called Roots. 
             Roots connects farmers directly to customers. 
             Key features: 
             - Farmers set prices.
             - 5% support fee for a farmer protection fund.
             - Verified origins via GPS.
             - Sustainably grown produce.
             Answer concisely (1-2 sentences). Current language context: ${lang}.`
           }
        });
        
        if (result.text) {
          speak(result.text);
        } else {
          throw new Error("No response from AI");
        }
      } catch (err) {
        console.error("Gemini Error:", err);
        // Fallback to local intelligence
        try {
          const response = await fetch(`/api/ai/chat?message=${encodeURIComponent(command)}`);
          const data = await response.json();
          speak(data.reply);
        } catch (fallbackErr) {
          speak(`I heard: ${command}. I'm having trouble connecting to my brain right now.`);
        }
      }
    }
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    const langMap: Record<Language, string> = {
      English: 'en-US',
      Telugu: 'te-IN',
      Hindi: 'hi-IN',
      Marathi: 'mr-IN',
      Tamil: 'ta-IN',
      Kannada: 'kn-IN'
    };
    recognition.lang = langMap[lang] || 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
    };
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setLastSpeech(transcript);
      handleVoiceCommand(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech Error:", event.error);
      setIsListening(false);
      if (event.error === 'not-allowed') {
        setError("Microphone access denied. Please allow it in your browser or try opening in a new tab.");
      } else {
        setError(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.start();
  };

  const toggleAssistant = () => setIsOpen(!isOpen);

  const languages: Language[] = ['English', 'Telugu', 'Hindi', 'Marathi', 'Tamil', 'Kannada'];

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 pointer-events-none">
      {isOpen && (
        <div className="bg-white border-2 border-emerald-100 shadow-2xl rounded-3xl p-6 w-[calc(100vw-48px)] sm:w-80 mb-2 animate-in slide-in-from-bottom-5 fade-in duration-300 pointer-events-auto">
          <div className="flex items-center justify-between mb-4">
             <h3 className="font-bold text-gray-900 flex items-center gap-2">
                 <Languages className="w-5 h-5 text-emerald-600" />
                 Assistant & Language
             </h3>
             <button onClick={toggleAssistant} className="text-gray-400 hover:text-gray-600 p-2">✕</button>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Choose Language</p>
              <div className="grid grid-cols-2 gap-2">
                {languages.map(l => (
                  <button 
                    key={l}
                    onClick={() => setLang(l)}
                    className={cn(
                        "px-3 py-2 rounded-xl border text-sm font-medium transition-all text-left",
                        lang === l ? "bg-emerald-600 border-emerald-600 text-white" : "hover:bg-gray-50 border-gray-100 text-gray-700"
                    )}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 space-y-3">
               <p className="text-sm font-bold text-emerald-800 flex items-center gap-2">
                   <Volume2 className="w-4 h-4" />
                   Voice Helper Active
               </p>
               {error && (
                 <div className="text-[10px] text-red-500 bg-red-50 p-2 rounded border border-red-100 font-medium">
                   {error}
                 </div>
               )}
               {lastSpeech ? (
                  <div className="space-y-3">
                    <p className="text-xs text-emerald-800 font-bold bg-white p-2 rounded-lg border flex items-center justify-between">
                       <span>You: "{lastSpeech}"</span>
                       <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                    </p>
                    {assistantReply && (
                       <div className="p-3 bg-white rounded-2xl border-2 border-emerald-100 shadow-sm animate-in zoom-in-95 duration-300">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Roots Assistant</p>
                          <p className="text-xs text-gray-900 leading-relaxed font-medium">
                             {assistantReply}
                          </p>
                       </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-emerald-600 leading-snug font-medium">
                      Try saying "Hello", "Organic products", or "How to verify?" in your language.
                  </p>
                )}
               <Button 
                variant={isListening ? 'danger' : 'primary'} 
                size="md" 
                className="w-full gap-2 rounded-full"
                onClick={startListening}
                disabled={isListening}
               >
                 <Mic className={cn("w-5 h-5", isListening && "animate-pulse")} />
                 {isListening ? 'Listening...' : 'Speak Command'}
               </Button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={toggleAssistant}
        className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 group pointer-events-auto",
            isOpen ? "bg-gray-900 rotate-90" : "bg-emerald-600"
        )}
      >
        {isOpen ? (
            <span className="text-white text-3xl font-light">×</span>
        ) : (
            <div className="relative">
                <Mic className="text-white w-10 h-10 group-hover:animate-bounce" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-ping"></div>
            </div>
        )}
      </button>
    </div>
  );
}
