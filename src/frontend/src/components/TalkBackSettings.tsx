import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, TestTube } from 'lucide-react';
import { useTalkBackContext } from '../contexts/TalkBackContext';
import { toast } from 'sonner';

export default function TalkBackSettings() {
  const talkBack = useTalkBackContext();

  const handleTest = () => {
    talkBack.speak(
      'TalkBack is working correctly. This is a test of the voice guidance system for Tally.',
      true
    );
  };

  if (!talkBack.isSupported) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <VolumeX className="h-5 w-5" />
            TalkBack Accessibility
          </CardTitle>
          <CardDescription>
            Voice guidance is not supported in your browser
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            TalkBack requires a browser that supports the Web Speech API. Please try using a modern browser like Chrome, Edge, or Safari.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Volume2 className="h-5 w-5" />
          TalkBack Accessibility
        </CardTitle>
        <CardDescription>
          Enable spoken feedback and voice guidance throughout the app
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="talkback-enabled">Enable TalkBack</Label>
            <p className="text-sm text-muted-foreground">
              Provides spoken feedback for actions, results, and errors
            </p>
          </div>
          <Switch
            id="talkback-enabled"
            checked={talkBack.isEnabled}
            onCheckedChange={(checked) => {
              if (checked) {
                talkBack.enable();
                toast.success('TalkBack enabled');
                talkBack.speak('TalkBack enabled. You will now receive spoken feedback throughout the app.');
              } else {
                talkBack.disable();
                toast.success('TalkBack disabled');
              }
            }}
          />
        </div>

        {talkBack.isEnabled && (
          <>
            <div className="space-y-2">
              <Label>Speech Rate: {talkBack.config.rate?.toFixed(1)}x</Label>
              <Slider
                value={[talkBack.config.rate || 1.0]}
                onValueChange={([value]) => talkBack.setConfig({ rate: value })}
                min={0.5}
                max={2.0}
                step={0.1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Adjust how fast the voice speaks
              </p>
            </div>

            <div className="space-y-2">
              <Label>Pitch: {talkBack.config.pitch?.toFixed(1)}</Label>
              <Slider
                value={[talkBack.config.pitch || 1.0]}
                onValueChange={([value]) => talkBack.setConfig({ pitch: value })}
                min={0.5}
                max={2.0}
                step={0.1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Adjust the voice pitch
              </p>
            </div>

            <div className="space-y-2">
              <Label>Volume: {Math.round((talkBack.config.volume || 1.0) * 100)}%</Label>
              <Slider
                value={[talkBack.config.volume || 1.0]}
                onValueChange={([value]) => talkBack.setConfig({ volume: value })}
                min={0.1}
                max={1.0}
                step={0.1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Adjust the voice volume
              </p>
            </div>

            <Button onClick={handleTest} variant="outline" className="w-full">
              <TestTube className="mr-2 h-4 w-4" />
              Test TalkBack
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
