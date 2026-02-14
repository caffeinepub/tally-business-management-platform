import { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, AlertCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface VoiceCommandCenterProps {
  onNavigate: (tabId: string) => void;
}

export default function VoiceCommandCenter({ onNavigate }: VoiceCommandCenterProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      try {
        setIsSupported(true);
        const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognitionInstance = new SpeechRecognitionClass() as SpeechRecognition;
        
        recognitionInstance.continuous = true;
        recognitionInstance.interimResults = true;
        recognitionInstance.lang = 'en-US';

        recognitionInstance.onresult = (event: SpeechRecognitionEvent) => {
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            }
          }
          
          if (finalTranscript) {
            setTranscript(finalTranscript);
            processVoiceCommand(finalTranscript.toLowerCase().trim());
            setError(null);
          }
        };

        recognitionInstance.onerror = (event: SpeechRecognitionErrorEvent) => {
          console.error('Speech recognition error:', event.error);
          setError(`Voice recognition error: ${event.error}`);
          setIsListening(false);
        };

        recognitionInstance.onend = () => {
          setIsListening(false);
        };

        setRecognition(recognitionInstance);
      } catch (err) {
        console.warn('Speech recognition initialization failed:', err);
        setError('Voice recognition not available');
        setIsSupported(false);
      }
    }
  }, []);

  const processVoiceCommand = (command: string) => {
    if (command.includes('go to') || command.includes('open') || command.includes('show')) {
      if (command.includes('dashboard')) onNavigate('dashboard');
      else if (command.includes('inventory')) onNavigate('inventory');
      else if (command.includes('events')) onNavigate('events');
      else if (command.includes('reviews')) onNavigate('reviews');
      else if (command.includes('feedback')) onNavigate('feedback');
      else if (command.includes('search')) onNavigate('search');
      else if (command.includes('demo')) onNavigate('demo');
      else if (command.includes('invites')) onNavigate('invites');
    }
    
    if (command.includes('add item') || command.includes('new item')) {
      const event = new CustomEvent('voice-add-item');
      window.dispatchEvent(event);
    }
    
    if (command.includes('scan barcode') || command.includes('scan code')) {
      const event = new CustomEvent('voice-scan-barcode');
      window.dispatchEvent(event);
    }
    
    setTimeout(() => setTranscript(''), 3000);
  };

  const toggleListening = () => {
    if (!recognition) return;
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        recognition.start();
        setIsListening(true);
        setTranscript('');
        setError(null);
      } catch (err) {
        console.error('Failed to start voice recognition:', err);
        setError('Failed to start voice recognition');
        setIsListening(false);
      }
    }
  };

  if (!isSupported) {
    return (
      <Alert className="border-muted">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Voice commands are not supported in this browser. Please use a modern browser with microphone support.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="card-modern border-primary/20">
      <CardContent className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleListening}
              className={`touch-target-lg rounded-xl transition-all duration-300 flex-shrink-0 ${
                isListening 
                  ? 'gradient-primary text-white shadow-glow voice-pulse' 
                  : 'hover:bg-primary/10'
              }`}
              aria-label={isListening ? 'Stop listening' : 'Start voice commands'}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">Voice Commands</h3>
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                {isListening ? 'Listening...' : 'Tap to activate voice control'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-shrink-0">
            <Badge variant={isListening ? 'default' : 'secondary'} className="gap-1.5">
              <Volume2 className="h-3 w-3" />
              {isListening ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </div>
        
        {error && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {transcript && (
          <div className="mt-4 p-3 bg-primary/10 rounded-xl border border-primary/20 animate-slide-up">
            <p className="text-sm sm:text-base text-foreground">
              <span className="font-medium">Heard:</span> "{transcript}"
            </p>
          </div>
        )}
        
        {!isListening && !error && (
          <div className="mt-4 text-xs sm:text-sm text-muted-foreground">
            <p className="mb-2 font-medium">Try saying:</p>
            <ul className="space-y-1 ml-4">
              <li>• "Go to inventory" or "Open dashboard"</li>
              <li>• "Add item" or "Scan barcode"</li>
              <li>• "Show demo market" or "Open search"</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
