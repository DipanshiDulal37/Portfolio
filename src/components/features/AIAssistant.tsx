// ============================================================
// AIAssistant — Floating chat assistant with Voice Mode
// ============================================================

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { assistantGreeting, assistantSuggestions, findAnswer } from '../../data/assistantKnowledge';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
import type { AssistantMessage } from '../../types';

// ── Waveform Visualiser (animated bars) ──────────────────────
function WaveformVisualizer({ active, color }: { active: boolean; color: 'cyan' | 'pink' }) {
  const bars = [3, 5, 8, 5, 9, 4, 7, 5, 3, 6, 8, 4];
  const gradientId = color === 'cyan' ? '#3B82F6' : '#8B5CF6';
  return (
    <div className="flex items-center gap-[2px]" aria-hidden>
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-[2px] rounded-full"
          style={{ backgroundColor: gradientId }}
          animate={
            active
              ? {
                  height: [`${h * 2}px`, `${h * 4}px`, `${h * 2}px`],
                  opacity: [0.6, 1, 0.6],
                }
              : { height: '4px', opacity: 0.3 }
          }
          transition={{
            duration: 0.6 + i * 0.05,
            repeat: active ? Infinity : 0,
            delay: i * 0.04,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// ── Pulsating ring for mic button ─────────────────────────────
function PulseRing({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <>
      {[1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.8 + i * 0.3], opacity: [0.6, 0] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            delay: i * 0.5,
            ease: 'easeOut',
          }}
        />
      ))}
    </>
  );
}

// ── Speak button on individual messages ───────────────────────
function SpeakButton({
  text,
  onSpeak,
  isSpeaking,
  isThisActive,
}: {
  text: string;
  onSpeak: (text: string, id: string) => void;
  isSpeaking: boolean;
  isThisActive: boolean;
}) {
  return (
    <motion.button
      onClick={() => onSpeak(text, text.slice(0, 20))}
      className="mt-1 flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] text-slate-500 transition-all hover:text-blue-400"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Speak this message"
      title="Read aloud"
    >
      {isThisActive && isSpeaking ? (
        <VolumeX size={10} className="text-purple-400" />
      ) : (
        <Volume2 size={10} />
      )}
      {isThisActive && isSpeaking ? 'Stop' : 'Speak'}
    </motion.button>
  );
}

// ── Message content renderer (handles bold + links) ──────────
function MessageContent({ content }: { content: string }) {
  return (
    <>
      {content.split('\n').map((line, i, arr) => (
        <span key={i}>
          {line.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g).map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={j} className="font-semibold text-white">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
            if (linkMatch) {
              return (
                <a
                  key={j}
                  href={linkMatch[2]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
                >
                  {linkMatch[1]}
                </a>
              );
            }
            return part;
          })}
          {i < arr.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

// ── Main component ────────────────────────────────────────────
export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: assistantGreeting,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeSpeakId, setActiveSpeakId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const voice = useVoiceAssistant();

  // Auto-fill input from voice transcript
  useEffect(() => {
    if (voice.transcript) {
      setInput(voice.transcript);
    }
  }, [voice.transcript]);

  // Auto-send when listening stops and transcript is present
  useEffect(() => {
    if (!voice.isListening && voice.transcript.trim()) {
      // Small delay to show the user what was transcribed
      const timer = setTimeout(() => {
        handleSend(voice.transcript.trim(), true /* from voice */);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [voice.isListening]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // ── Send handler ────────────────────────────────────────────
  const handleSend = useCallback(
    (text?: string, fromVoice = false) => {
      const query = text || input.trim();
      if (!query) return;

      const userMessage: AssistantMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: query,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput('');
      setIsTyping(true);

      setTimeout(() => {
        const response = findAnswer(query);
        const assistantId = (Date.now() + 1).toString();
        const assistantMessage: AssistantMessage = {
          id: assistantId,
          role: 'assistant',
          content: response,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);

        // Auto-speak response if user spoke
        if (fromVoice && voice.isSupported) {
          setActiveSpeakId(assistantId);
          voice.speak(response, () => {
            setActiveSpeakId(null);
            // Agentic loop: re-listen after speaking
            setTimeout(() => {
              if (isOpen) voice.startListening();
            }, 600);
          });
        }
      }, 600 + Math.random() * 400);
    },
    [input, voice, isOpen]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Speak a specific message aloud
  const handleSpeakMessage = (text: string, id: string) => {
    if (activeSpeakId === id && voice.isSpeaking) {
      voice.cancelSpeech();
      setActiveSpeakId(null);
      return;
    }
    setActiveSpeakId(id);
    voice.speak(text, () => setActiveSpeakId(null));
  };

  // Determine header status label
  const statusLabel = voice.isListening
    ? '🎙️ Listening...'
    : voice.isSpeaking
      ? '🔊 Speaking...'
      : '● Online';

  const statusColor = voice.isListening
    ? 'text-blue-400'
    : voice.isSpeaking
      ? 'text-purple-400'
      : 'text-green-400';

  return (
    <>
      {/* ── Floating Chat Bubble ─────────────────────────── */}
      <motion.button
        className="fixed right-3.5 sm:right-6 bottom-20 sm:bottom-24 z-50 flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: isOpen ? 180 : 0 }}
        aria-label="Toggle AI Assistant"
        id="ai-assistant-toggle"
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>

      {/* ── Chat Window ──────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed right-3.5 sm:right-6 bottom-36 sm:bottom-44 z-50 flex h-[500px] sm:h-[540px] w-[390px] max-w-[calc(100vw-1.75rem)] flex-col overflow-hidden rounded-2xl border border-pink-500/20 bg-[#12020D]/95 shadow-2xl backdrop-blur-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            id="ai-assistant-window"
          >
            {/* ── Header ───────────────────────────────────── */}
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
              <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                <Sparkles size={18} />
                {(voice.isListening || voice.isSpeaking) && (
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-blue-400 ring-2 ring-[#0a0f1e] animate-pulse" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-['Space_Grotesk'] text-sm font-semibold text-white truncate">
                  DipanshiOS Assistant
                </h3>
                <p className={`text-xs font-medium transition-colors ${statusColor}`}>
                  {statusLabel}
                </p>
              </div>

              {/* Waveform in header during voice mode */}
              {(voice.isListening || voice.isSpeaking) && (
                <WaveformVisualizer
                  active={voice.isListening || voice.isSpeaking}
                  color={voice.isListening ? 'cyan' : 'pink'}
                />
              )}
            </div>

            {/* ── Voice mode banner ─────────────────────────── */}
            <AnimatePresence>
              {voice.isListening && (
                <motion.div
                  className="flex items-center justify-center gap-2 border-b border-blue-400/20 bg-blue-400/10 py-2 text-xs font-medium text-blue-300"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  <Mic size={12} className="animate-pulse" />
                  Speak now — I'm listening
                </motion.div>
              )}
              {voice.isSpeaking && !voice.isListening && (
                <motion.div
                  className="flex items-center justify-center gap-2 border-b border-purple-400/20 bg-purple-400/10 py-2 text-xs font-medium text-purple-300"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  <Volume2 size={12} className="animate-pulse" />
                  Speaking response...
                  <button
                    onClick={() => { voice.cancelSpeech(); setActiveSpeakId(null); }}
                    className="ml-1 rounded-full bg-purple-400/20 px-2 py-0.5 text-[10px] hover:bg-purple-400/40 transition-colors"
                  >
                    Stop
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Messages ──────────────────────────────────── */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg ${
                      msg.role === 'assistant'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-violet-500/20 text-violet-400'
                    }`}
                  >
                    {msg.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
                  </div>

                  <div className="flex flex-col">
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.role === 'assistant'
                          ? 'bg-white/[0.05] text-slate-300'
                          : 'bg-blue-500/20 text-white'
                      }`}
                    >
                      <MessageContent content={msg.content} />
                    </div>

                    {/* Per-message speak button for assistant messages */}
                    {msg.role === 'assistant' && voice.isSupported && (
                      <SpeakButton
                        text={msg.content}
                        onSpeak={handleSpeakMessage}
                        isSpeaking={voice.isSpeaking}
                        isThisActive={activeSpeakId === msg.id}
                      />
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                    <Bot size={14} />
                  </div>
                  <div className="flex gap-1 rounded-2xl bg-white/[0.05] px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-slate-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* ── Suggestions ───────────────────────────────── */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 border-t border-white/[0.04] px-4 py-3">
                {assistantSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSend(suggestion)}
                    className="rounded-full bg-white/[0.05] px-3 py-1.5 text-xs text-slate-400 transition-colors hover:bg-white/[0.1] hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* ── Input Row ─────────────────────────────────── */}
            <div className="border-t border-white/[0.06] p-3">
              <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2">

                {/* Mic button */}
                {voice.isSupported && (
                  <div className="relative flex-shrink-0">
                    <PulseRing active={voice.isListening} />
                    <motion.button
                      onClick={voice.toggleListening}
                      className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                          voice.isListening
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                          : 'bg-white/[0.08] text-slate-400 hover:bg-white/[0.15] hover:text-blue-400'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={voice.isListening ? 'Stop listening' : 'Start voice input'}
                      title={voice.isListening ? 'Stop listening' : 'Voice input'}
                      id="voice-toggle-btn"
                    >
                      {voice.isListening ? <MicOff size={14} /> : <Mic size={14} />}
                    </motion.button>
                  </div>
                )}

                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    voice.isListening
                      ? '🎙️ Listening...'
                      : voice.isSupported
                        ? 'Ask or tap mic to speak...'
                        : 'Ask me anything...'
                  }
                  className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
                  aria-label="Chat message input"
                />

                <motion.button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500 text-white transition-all hover:bg-blue-400 disabled:opacity-30 disabled:hover:bg-blue-500"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Send message"
                  id="send-message-btn"
                >
                  <Send size={14} />
                </motion.button>
              </div>

              {/* Voice capability hint */}
              {voice.isSupported && !voice.isListening && !voice.isSpeaking && (
                <p className="mt-1.5 text-center text-[10px] text-slate-600">
                  🎙️ Tap mic for voice conversation
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
