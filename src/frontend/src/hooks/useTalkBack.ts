import { useEffect, useRef, useState } from 'react';

export interface TalkBackConfig {
  enabled: boolean;
  rate?: number;
  pitch?: number;
  volume?: number;
  lang?: string;
}

export interface UseTalkBackReturn {
  isEnabled: boolean;
  isSupported: boolean;
  isSpeaking: boolean;
  speak: (text: string, interrupt?: boolean) => void;
  stop: () => void;
  toggle: () => void;
  enable: () => void;
  disable: () => void;
  setConfig: (config: Partial<TalkBackConfig>) => void;
  config: TalkBackConfig;
}

const DEFAULT_CONFIG: TalkBackConfig = {
  enabled: false,
  rate: 1.0,
  pitch: 1.0,
  volume: 1.0,
  lang: 'en-US',
};

export function useTalkBack(initialConfig?: Partial<TalkBackConfig>): UseTalkBackReturn {
  const [config, setConfigState] = useState<TalkBackConfig>({
    ...DEFAULT_CONFIG,
    ...initialConfig,
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (isSupported) {
      synthRef.current = window.speechSynthesis;
    }
  }, [isSupported]);

  const speak = (text: string, interrupt = false) => {
    if (!isSupported || !config.enabled || !synthRef.current) return;

    if (interrupt && synthRef.current.speaking) {
      synthRef.current.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = config.rate || 1.0;
    utterance.pitch = config.pitch || 1.0;
    utterance.volume = config.volume || 1.0;
    utterance.lang = config.lang || 'en-US';

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    utteranceRef.current = utterance;
    synthRef.current.speak(utterance);
  };

  const stop = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const toggle = () => {
    setConfigState((prev) => ({ ...prev, enabled: !prev.enabled }));
  };

  const enable = () => {
    setConfigState((prev) => ({ ...prev, enabled: true }));
  };

  const disable = () => {
    stop();
    setConfigState((prev) => ({ ...prev, enabled: false }));
  };

  const setConfig = (newConfig: Partial<TalkBackConfig>) => {
    setConfigState((prev) => ({ ...prev, ...newConfig }));
  };

  return {
    isEnabled: config.enabled,
    isSupported,
    isSpeaking,
    speak,
    stop,
    toggle,
    enable,
    disable,
    setConfig,
    config,
  };
}
