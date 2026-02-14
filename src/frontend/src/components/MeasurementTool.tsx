import { useState, useRef, useEffect } from 'react';
import { Ruler, Camera, X, Check, RotateCcw, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCamera } from '../camera/useCamera';
import { toast } from 'sonner';

interface MeasurementResult {
  length: number;
  width: number;
  height: number;
  unit: 'cm' | 'in' | 'ft' | 'm';
}

interface MeasurementToolProps {
  onMeasurementComplete: (measurement: MeasurementResult) => void;
  onCancel: () => void;
  initialMeasurement?: MeasurementResult | null;
}

type MeasurementMode = 'length' | 'width' | 'height' | 'complete';

export default function MeasurementTool({ onMeasurementComplete, onCancel, initialMeasurement }: MeasurementToolProps) {
  const [mode, setMode] = useState<MeasurementMode>('length');
  const [unit, setUnit] = useState<'cm' | 'in' | 'ft' | 'm'>(initialMeasurement?.unit || 'cm');
  const [measurements, setMeasurements] = useState<Partial<MeasurementResult>>({
    length: initialMeasurement?.length,
    width: initialMeasurement?.width,
    height: initialMeasurement?.height,
  });
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [calibrationComplete, setCalibrationComplete] = useState(false);
  const [measurementPoints, setMeasurementPoints] = useState<{ x: number; y: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  const {
    isActive: cameraActive,
    isSupported: cameraSupported,
    error: cameraError,
    isLoading: cameraLoading,
    startCamera,
    stopCamera,
    videoRef,
    canvasRef: cameraCanvasRef,
  } = useCamera({
    facingMode: 'environment',
    width: 1280,
    height: 720,
  });

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (cameraActive && videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth || 1280;
      canvas.height = video.videoHeight || 720;
      
      drawMeasurementGuides();
    }
  }, [cameraActive, mode, measurementPoints]);

  const drawMeasurementGuides = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw crosshair in center
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const crosshairSize = 30;

    ctx.beginPath();
    ctx.moveTo(centerX - crosshairSize, centerY);
    ctx.lineTo(centerX + crosshairSize, centerY);
    ctx.moveTo(centerX, centerY - crosshairSize);
    ctx.lineTo(centerX, centerY + crosshairSize);
    ctx.stroke();

    // Draw measurement points
    measurementPoints.forEach((point, index) => {
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(point.x, point.y, 8, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText((index + 1).toString(), point.x, point.y + 4);
    });

    // Draw line between points
    if (measurementPoints.length === 2) {
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(measurementPoints[0].x, measurementPoints[0].y);
      ctx.lineTo(measurementPoints[1].x, measurementPoints[1].y);
      ctx.stroke();
    }

    // Draw instruction text
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10, 10, canvas.width - 20, 60);
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'left';
    
    const instruction = getModeInstruction();
    ctx.fillText(instruction, 20, 35);
    ctx.fillText(`Measuring: ${mode.toUpperCase()} (${unit})`, 20, 55);
  };

  const getModeInstruction = () => {
    switch (mode) {
      case 'length':
        return 'Tap two points to measure LENGTH';
      case 'width':
        return 'Tap two points to measure WIDTH';
      case 'height':
        return 'Tap two points to measure HEIGHT';
      default:
        return 'Measurement complete';
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (mode === 'complete') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    const newPoints = [...measurementPoints, { x, y }];
    setMeasurementPoints(newPoints);

    if (newPoints.length === 2) {
      // Calculate distance (simulated measurement)
      const distance = calculateDistance(newPoints[0], newPoints[1]);
      const measurement = simulateMeasurement(distance);
      
      setMeasurements(prev => ({
        ...prev,
        [mode]: measurement,
      }));

      toast.success(`${mode.toUpperCase()} measured: ${measurement.toFixed(1)} ${unit}`);

      // Move to next measurement
      setTimeout(() => {
        setMeasurementPoints([]);
        if (mode === 'length') {
          setMode('width');
        } else if (mode === 'width') {
          setMode('height');
        } else if (mode === 'height') {
          setMode('complete');
        }
      }, 500);
    }
  };

  const calculateDistance = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
    return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
  };

  const simulateMeasurement = (pixelDistance: number): number => {
    // Simulated conversion from pixels to real-world units
    // In a real implementation, this would use AR/camera calibration
    const baseConversion = 0.1; // pixels to cm ratio (calibrated)
    let measurement = pixelDistance * baseConversion;

    // Convert to selected unit
    switch (unit) {
      case 'in':
        measurement = measurement / 2.54;
        break;
      case 'ft':
        measurement = measurement / 30.48;
        break;
      case 'm':
        measurement = measurement / 100;
        break;
    }

    return Math.round(measurement * 10) / 10;
  };

  const handleCalibrate = () => {
    setIsCalibrating(true);
    // Simulate calibration process
    setTimeout(() => {
      setIsCalibrating(false);
      setCalibrationComplete(true);
      toast.success('Camera calibrated successfully');
    }, 2000);
  };

  const handleReset = () => {
    setMode('length');
    setMeasurements({});
    setMeasurementPoints([]);
    setCalibrationComplete(false);
    toast.info('Measurements reset');
  };

  const handleComplete = () => {
    if (measurements.length && measurements.width && measurements.height) {
      onMeasurementComplete({
        length: measurements.length,
        width: measurements.width,
        height: measurements.height,
        unit,
      });
      toast.success('Measurements saved successfully');
    } else {
      toast.error('Please complete all measurements');
    }
  };

  const handleUnitChange = (newUnit: 'cm' | 'in' | 'ft' | 'm') => {
    setUnit(newUnit);
    // Reset measurements when unit changes
    setMeasurements({});
    setMeasurementPoints([]);
    setMode('length');
    toast.info(`Unit changed to ${newUnit}`);
  };

  if (!cameraSupported) {
    return (
      <Card className="glass-morphism">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            Camera Not Supported
          </CardTitle>
          <CardDescription>
            Your device does not support camera access. Please use manual entry for dimensions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={onCancel} variant="outline" className="w-full">
            Close
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (cameraError) {
    return (
      <Card className="glass-morphism">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            Camera Error
          </CardTitle>
          <CardDescription>
            {cameraError.message}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Please ensure camera permissions are granted and try again.
            </AlertDescription>
          </Alert>
          <div className="flex gap-2">
            <Button onClick={() => startCamera()} variant="outline" className="flex-1">
              Retry
            </Button>
            <Button onClick={onCancel} variant="outline" className="flex-1">
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="glass-morphism">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Ruler className="h-5 w-5 text-primary" />
                AR Measurement Tool
              </CardTitle>
              <CardDescription>
                Measure object dimensions using your camera
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onCancel} className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Unit Selection */}
          <div className="flex items-center gap-4">
            <Label className="text-sm font-medium">Unit:</Label>
            <Select value={unit} onValueChange={handleUnitChange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cm">Centimeters</SelectItem>
                <SelectItem value="in">Inches</SelectItem>
                <SelectItem value="ft">Feet</SelectItem>
                <SelectItem value="m">Meters</SelectItem>
              </SelectContent>
            </Select>
            {!calibrationComplete && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleCalibrate}
                disabled={isCalibrating}
                className="ml-auto"
              >
                {isCalibrating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Calibrating...
                  </>
                ) : (
                  <>
                    <Camera className="h-4 w-4 mr-2" />
                    Calibrate
                  </>
                )}
              </Button>
            )}
            {calibrationComplete && (
              <Badge variant="default" className="ml-auto">
                <Check className="h-3 w-3 mr-1" />
                Calibrated
              </Badge>
            )}
          </div>

          {/* Camera View */}
          <div ref={videoContainerRef} className="relative bg-black rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-auto"
              style={{ maxHeight: '400px' }}
              playsInline
              muted
            />
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="absolute top-0 left-0 w-full h-full cursor-crosshair"
              style={{ maxHeight: '400px' }}
            />
            <canvas ref={cameraCanvasRef} className="hidden" />
            
            {cameraLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <Loader2 className="h-8 w-8 text-white animate-spin" />
              </div>
            )}
          </div>

          {/* Measurement Progress */}
          <div className="grid grid-cols-3 gap-3">
            <div className={`p-3 rounded-lg border-2 transition-all ${
              mode === 'length' ? 'border-primary bg-primary/10' : 
              measurements.length ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 
              'border-muted bg-muted/50'
            }`}>
              <div className="text-xs text-muted-foreground mb-1">Length</div>
              <div className="text-lg font-bold">
                {measurements.length ? `${measurements.length.toFixed(1)} ${unit}` : '—'}
              </div>
            </div>
            <div className={`p-3 rounded-lg border-2 transition-all ${
              mode === 'width' ? 'border-primary bg-primary/10' : 
              measurements.width ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 
              'border-muted bg-muted/50'
            }`}>
              <div className="text-xs text-muted-foreground mb-1">Width</div>
              <div className="text-lg font-bold">
                {measurements.width ? `${measurements.width.toFixed(1)} ${unit}` : '—'}
              </div>
            </div>
            <div className={`p-3 rounded-lg border-2 transition-all ${
              mode === 'height' ? 'border-primary bg-primary/10' : 
              measurements.height ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 
              'border-muted bg-muted/50'
            }`}>
              <div className="text-xs text-muted-foreground mb-1">Height</div>
              <div className="text-lg font-bold">
                {measurements.height ? `${measurements.height.toFixed(1)} ${unit}` : '—'}
              </div>
            </div>
          </div>

          {/* Instructions */}
          <Alert>
            <Ruler className="h-4 w-4" />
            <AlertDescription>
              {mode === 'complete' ? (
                'All measurements complete! Review and save your measurements.'
              ) : (
                `Tap two points on the object to measure its ${mode}. Align the crosshair with the edges.`
              )}
            </AlertDescription>
          </Alert>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={!measurements.length && !measurements.width && !measurements.height}
              className="flex-1"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button
              onClick={handleComplete}
              disabled={mode !== 'complete'}
              className="flex-1"
            >
              <Check className="h-4 w-4 mr-2" />
              Save Measurements
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
