import { useState, useEffect } from 'react';
import { QrCode, Camera, X, Zap, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useQRScanner } from '../qr-code/useQRScanner';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  onClose?: () => void;
}

export default function BarcodeScanner({ onScan, onClose }: BarcodeScannerProps) {
  const [isActive, setIsActive] = useState(false);
  const {
    qrResults,
    isScanning,
    isActive: cameraActive,
    isSupported,
    error,
    canStartScanning,
    startScanning,
    stopScanning,
    switchCamera,
    clearResults,
    videoRef,
    canvasRef
  } = useQRScanner({
    facingMode: 'environment',
    scanInterval: 150, // Slower for legacy devices
    maxResults: 3 // Fewer results for better performance
  });

  useEffect(() => {
    // Listen for voice commands
    const handleVoiceScan = () => {
      if (canStartScanning) {
        handleStartScanning();
      }
    };

    window.addEventListener('voice-scan-barcode', handleVoiceScan);
    return () => window.removeEventListener('voice-scan-barcode', handleVoiceScan);
  }, [canStartScanning]);

  useEffect(() => {
    if (qrResults.length > 0) {
      const latestResult = qrResults[0];
      onScan(latestResult.data);
    }
  }, [qrResults, onScan]);

  const handleStartScanning = async () => {
    setIsActive(true);
    await startScanning();
  };

  const handleStopScanning = async () => {
    setIsActive(false);
    await stopScanning();
  };

  if (isSupported === false) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="mobile-text">
          Camera access is not supported in this browser. Please use a modern browser with camera support.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Scanner Interface */}
      <Card className="glass-morphism shadow-tech">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <CardTitle className="flex items-center gap-2 mobile-text">
                <div className="p-2 tech-gradient rounded-lg flex-shrink-0">
                  <QrCode className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="truncate">RF-SMART Barcode Scanner</span>
              </CardTitle>
              <CardDescription className="mobile-text">
                Professional-grade barcode scanning for inventory management
              </CardDescription>
            </div>
            {onClose && (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onClose}
                className="touch-target-lg flex-shrink-0"
                aria-label="Close scanner"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Camera Preview */}
          <div className="relative">
            <div className="aspect-video bg-black rounded-lg sm:rounded-xl overflow-hidden relative">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                playsInline
                muted
                autoPlay
              />
              <canvas ref={canvasRef} className="hidden" />
              
              {/* Scanner Overlay - Simplified for legacy devices */}
              {isScanning && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-primary rounded-lg relative">
                      <div className="absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
                      <div className="absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
                      <div className="absolute bottom-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
                      <div className="absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
                      {/* Simplified overlay for better performance */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"></div>
                    </div>
                    <p className="text-white text-center mt-4 font-medium mobile-text">
                      Position barcode within the frame
                    </p>
                  </div>
                </div>
              )}
              
              {/* Status Indicators */}
              <div className="absolute top-2 sm:top-4 left-2 sm:left-4 flex flex-col sm:flex-row gap-2">
                <Badge variant={cameraActive ? 'default' : 'secondary'} className="gap-1 mobile-text">
                  <Camera className="h-3 w-3" />
                  {cameraActive ? 'Active' : 'Inactive'}
                </Badge>
                {isScanning && (
                  <Badge variant="default" className="gap-1 tech-gradient mobile-text">
                    <Zap className="h-3 w-3" />
                    Scanning
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            {!cameraActive ? (
              <Button 
                onClick={handleStartScanning}
                disabled={!canStartScanning}
                className="tech-gradient text-white shadow-tech hover:shadow-glow mobile-button w-full sm:w-auto"
              >
                <Camera className="h-4 w-4 mr-2" />
                Start Scanner
              </Button>
            ) : (
              <Button 
                onClick={handleStopScanning}
                variant="destructive"
                className="mobile-button w-full sm:w-auto"
              >
                <X className="h-4 w-4 mr-2" />
                Stop Scanner
              </Button>
            )}
            
            {cameraActive && (
              <Button 
                onClick={switchCamera}
                variant="outline"
                className="mobile-button w-full sm:w-auto"
              >
                <Camera className="h-4 w-4 mr-2" />
                Switch Camera
              </Button>
            )}
            
            {qrResults.length > 0 && (
              <Button 
                onClick={clearResults}
                variant="outline"
                className="mobile-button w-full sm:w-auto"
              >
                Clear Results
              </Button>
            )}
          </div>

          {/* Error Display */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="mobile-text">
                {error.message}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Scan Results */}
      {qrResults.length > 0 && (
        <Card className="glass-morphism">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 mobile-text">
              <QrCode className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              Scan Results ({qrResults.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {qrResults.map((result, index) => (
                <div 
                  key={result.timestamp} 
                  className={`p-3 sm:p-4 rounded-lg border ${
                    index === 0 
                      ? 'bg-primary/10 border-primary/20' 
                      : 'bg-muted/50 border-border'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <code className="text-sm sm:text-base font-mono bg-background px-2 py-1 rounded break-all">
                      {result.data}
                    </code>
                    <Badge variant={index === 0 ? 'default' : 'secondary'} className="self-start sm:self-center">
                      {new Date(result.timestamp).toLocaleTimeString()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
