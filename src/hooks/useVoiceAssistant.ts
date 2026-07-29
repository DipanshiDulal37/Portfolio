// ============================================================
// useVoiceAssistant — Web Speech API hook
// ============================================================
// Uses the browser's native SpeechRecognition (mic → text)
// and SpeechSynthesis (text → speech).
// No external API keys required.
// ============================================================

import { useState, useRef, useCallback, useEffect } from 'react';

// ── Type augmentation for browser Speech API ──────────────
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition: new () => ISpeechRecognition;
    webkitSpeechRecognition: new () => ISpeechRecognition;
  }
}

// ── Hook return type ──────────────────────────────────────
export interface VoiceAssistantState {
  isListening: boolean;
  isSpeaking: boolean;
  isSupported: boolean;
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
  speak: (text: string, onEnd?: () => void) => void;
  cancelSpeech: () => void;
  toggleListening: () => void;
}

// ── Strip markdown for clean TTS output ──────────────────
function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')   // bold
    .replace(/\*(.*?)\*/g, '$1')       // italic
    .replace(/\[(.*?)\]\(.*?\)/g, '$1') // links
    .replace(/#{1,6}\s/g, '')          // headings
    .replace(/`{1,3}[^`]*`{1,3}/g, '') // code
    .replace(/\n+/g, '. ')            // newlines → pauses
    .replace(/\s+/g, ' ')
    .trim();
}

// ── Main hook ─────────────────────────────────────────────
export function useVoiceAssistant(): VoiceAssistantState {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');

  const recognitionRef = useRef<ISpeechRecognition | null>(null);
  const isSpeakingRef = useRef(false);
  const isListeningRef = useRef(false);

  // Check browser support
  const isSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) &&
    'speechSynthesis' in window;

  // ── Initialise SpeechRecognition ─────────────────────────
  useEffect(() => {
    if (!isSupported) return;

    const SpeechRecognitionClass =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognitionClass();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      isListeningRef.current = true;
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      setTranscript(finalTranscript || interimTranscript);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.warn('[VoiceAssistant] Recognition error:', event.error);
      setIsListening(false);
      isListeningRef.current = false;
    };

    recognition.onend = () => {
      setIsListening(false);
      isListeningRef.current = false;
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.abort();
      window.speechSynthesis?.cancel();
    };
  }, [isSupported]);

  // ── startListening ────────────────────────────────────────
  const startListening = useCallback(() => {
    if (!isSupported || !recognitionRef.current) return;
    if (isListeningRef.current) return;

    // Cancel any ongoing speech before listening
    window.speechSynthesis.cancel();
    isSpeakingRef.current = false;
    setIsSpeaking(false);

    setTranscript('');
    try {
      recognitionRef.current.start();
    } catch {
      // Ignore InvalidStateError if already started
    }
  }, [isSupported]);

  // ── stopListening ─────────────────────────────────────────
  const stopListening = useCallback(() => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch {
      // ignore
    }
  }, []);

  // ── toggleListening ───────────────────────────────────────
  const toggleListening = useCallback(() => {
    if (isListeningRef.current) {
      stopListening();
    } else {
      startListening();
    }
  }, [startListening, stopListening]);

  // ── speak ─────────────────────────────────────────────────
  const speak = useCallback(
    (text: string, onEnd?: () => void) => {
      if (!isSupported) return;

      window.speechSynthesis.cancel();
      const cleaned = stripMarkdown(text);
      const utterance = new SpeechSynthesisUtterance(cleaned);

      // Prefer a natural female voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          (v.name.toLowerCase().includes('female') ||
            v.name.toLowerCase().includes('samantha') ||
            v.name.toLowerCase().includes('google us english') ||
            v.name.toLowerCase().includes('zira'))
      );
      if (preferred) utterance.voice = preferred;

      utterance.rate = 1.05;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      utterance.onstart = () => {
        isSpeakingRef.current = true;
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        isSpeakingRef.current = false;
        setIsSpeaking(false);
        onEnd?.();
      };

      utterance.onerror = () => {
        isSpeakingRef.current = false;
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSupported]
  );

  // ── cancelSpeech ──────────────────────────────────────────
  const cancelSpeech = useCallback(() => {
    window.speechSynthesis?.cancel();
    isSpeakingRef.current = false;
    setIsSpeaking(false);
  }, []);

  return {
    isListening,
    isSpeaking,
    isSupported,
    transcript,
    startListening,
    stopListening,
    speak,
    cancelSpeech,
    toggleListening,
  };
}
