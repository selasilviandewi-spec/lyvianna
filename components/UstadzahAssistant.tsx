
import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, MessageCircleHeart, X, Volume2 } from 'lucide-react';
import { connectToUstadzah, LiveSessionHandlers } from '../services/geminiLive';

export const UstadzahAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState<{ text: string; isUser: boolean }[]>([]);
  const [currentResponse, setCurrentResponse] = useState("");
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  const stopSession = async () => {
    if (sessionRef.current) {
      await sessionRef.current.stop();
      sessionRef.current = null;
    }
    setIsActive(false);
    setIsConnecting(false);
    setTranscription([]);
    setCurrentResponse("");
  };

  const startSession = async () => {
    setIsConnecting(true);
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }

      const handlers: LiveSessionHandlers = {
        onAudioData: (buffer) => {
          if (!audioContextRef.current) return;
          const ctx = audioContextRef.current;
          nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
          
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(ctx.destination);
          source.start(nextStartTimeRef.current);
          nextStartTimeRef.current += buffer.duration;
          
          sourcesRef.current.add(source);
          source.onended = () => sourcesRef.current.delete(source);
        },
        onTranscription: (text, isUser) => {
          if (!isUser) {
            setCurrentResponse(prev => prev + text);
          } else {
            setTranscription(prev => [...prev, { text, isUser: true }]);
          }
        },
        onInterrupted: () => {
          sourcesRef.current.forEach(s => s.stop());
          sourcesRef.current.clear();
          nextStartTimeRef.current = 0;
        },
        onError: (err) => {
          console.error("Ustadzah Error:", err);
          stopSession();
        }
      };

      const session = await connectToUstadzah(handlers);
      sessionRef.current = session;
      setIsActive(true);
    } catch (err) {
      console.error("Failed to connect:", err);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isActive && (
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-pink-100 w-72 mb-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-pink-500 flex items-center gap-2">
              <MessageCircleHeart size={18} /> Ustadzah Nur
            </h3>
            <button onClick={stopSession} className="text-gray-400 hover:text-pink-500">
              <X size={18} />
            </button>
          </div>
          
          <div className="max-h-48 overflow-y-auto mb-3 text-sm space-y-2">
            {transcription.map((t, i) => (
              <div key={i} className={`p-2 rounded-lg ${t.isUser ? 'bg-pink-50 ml-4' : 'bg-gray-50 mr-4'}`}>
                {t.text}
              </div>
            ))}
            {currentResponse && (
              <div className="p-2 rounded-lg bg-gray-50 mr-4 italic">
                {currentResponse}
              </div>
            )}
            {!transcription.length && !currentResponse && (
              <p className="text-gray-400 text-center py-4 italic">"Assalamu'alaikum Shaliha! Ada yang ingin ditanyakan?"</p>
            )}
          </div>
          
          <div className="flex justify-center">
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-1 h-4 bg-pink-300 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        onClick={isActive ? stopSession : startSession}
        disabled={isConnecting}
        className={`w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 ${
          isActive ? 'bg-pink-500 text-white' : 'bg-white text-pink-500 border-2 border-pink-100'
        }`}
      >
        {isConnecting ? (
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-pink-500" />
        ) : isActive ? (
          <Mic size={28} />
        ) : (
          <div className="relative">
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-400 rounded-full animate-ping" />
            <MessageCircleHeart size={32} />
          </div>
        )}
      </button>
      
      {!isActive && !isConnecting && (
        <div className="mr-20 -mb-12 bg-white px-4 py-2 rounded-full shadow-md text-xs font-medium text-pink-400 border border-pink-50 whitespace-nowrap animate-bounce">
          Yuk Ngobrol Bareng Ustadzah! ✨
        </div>
      )}
    </div>
  );
};
