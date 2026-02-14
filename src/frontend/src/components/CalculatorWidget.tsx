import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Minimize2, Maximize2, Delete, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

interface CalculatorWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  isMinimized: boolean;
  onToggleMinimize: () => void;
  position: { x: number; y: number };
  onPositionChange: (position: { x: number; y: number }) => void;
}

export default function CalculatorWidget({
  isOpen,
  onClose,
  isMinimized,
  onToggleMinimize,
  position,
  onPositionChange
}: CalculatorWidgetProps) {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);
  const [history, setHistory] = useState<string[]>([]);
  const [memory, setMemory] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setDisplay('0');
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  }, [isOpen]);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    
    if (previousValue !== null && operation && !newNumber) {
      const result = calculate(previousValue, current, operation);
      setDisplay(result.toString());
      setPreviousValue(result);
      addToHistory(`${previousValue} ${operation} ${current} = ${result}`);
    } else {
      setPreviousValue(current);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      case '%': return a * (b / 100);
      default: return b;
    }
  };

  const handleEquals = () => {
    if (previousValue !== null && operation) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(result.toString());
      addToHistory(`${previousValue} ${operation} ${current} = ${result}`);
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const handleSquareRoot = () => {
    const current = parseFloat(display);
    const result = Math.sqrt(current);
    setDisplay(result.toString());
    addToHistory(`√${current} = ${result}`);
    setNewNumber(true);
  };

  const handleMemoryAdd = () => {
    setMemory(memory + parseFloat(display));
    toast.success('Added to memory');
  };

  const handleMemorySubtract = () => {
    setMemory(memory - parseFloat(display));
    toast.success('Subtracted from memory');
  };

  const handleMemoryRecall = () => {
    setDisplay(memory.toString());
    setNewNumber(true);
  };

  const handleMemoryClear = () => {
    setMemory(0);
    toast.success('Memory cleared');
  };

  const addToHistory = (entry: string) => {
    setHistory(prev => [entry, ...prev].slice(0, 10));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(display);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.calculator-drag-handle')) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onPositionChange({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, onPositionChange]);

  if (!isOpen) return null;

  if (isMinimized) {
    return (
      <div
        className="fixed z-50 cursor-move"
        style={{ left: position.x, top: position.y }}
        onMouseDown={handleMouseDown}
      >
        <Button
          onClick={onToggleMinimize}
          className="h-12 w-12 rounded-full shadow-lg bg-primary hover:bg-primary/90"
        >
          <img 
            src="/assets/generated/calculator-icon-transparent.dim_64x64.png" 
            alt="Calculator"
            className="h-6 w-6"
          />
        </Button>
      </div>
    );
  }

  return (
    <div
      className="fixed z-50"
      style={{ left: position.x, top: position.y }}
    >
      <Card className="w-80 shadow-2xl border-2">
        <CardHeader 
          className="p-3 pb-2 cursor-move calculator-drag-handle"
          onMouseDown={handleMouseDown}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img 
                src="/assets/generated/calculator-icon-transparent.dim_64x64.png" 
                alt="Calculator"
                className="h-5 w-5"
              />
              <CardTitle className="text-base">Calculator</CardTitle>
              {memory !== 0 && (
                <Badge variant="secondary" className="text-xs">M: {memory}</Badge>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleMinimize}
                className="h-7 w-7"
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-7 w-7"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-3 space-y-3">
          {/* Display */}
          <div className="bg-muted rounded-lg p-3 min-h-[60px] flex flex-col justify-end">
            {operation && previousValue !== null && (
              <div className="text-xs text-muted-foreground mb-1">
                {previousValue} {operation}
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <div className="text-2xl font-bold break-all flex-1">{display}</div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                className="h-8 w-8 flex-shrink-0"
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Memory Buttons */}
          <div className="grid grid-cols-4 gap-1">
            <Button variant="outline" size="sm" onClick={handleMemoryClear} className="text-xs">
              MC
            </Button>
            <Button variant="outline" size="sm" onClick={handleMemoryRecall} className="text-xs">
              MR
            </Button>
            <Button variant="outline" size="sm" onClick={handleMemoryAdd} className="text-xs">
              M+
            </Button>
            <Button variant="outline" size="sm" onClick={handleMemorySubtract} className="text-xs">
              M-
            </Button>
          </div>

          {/* Calculator Buttons */}
          <div className="grid grid-cols-4 gap-2">
            <Button variant="outline" onClick={handleClear} className="col-span-2">
              C
            </Button>
            <Button variant="outline" onClick={handleBackspace}>
              <Delete className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={() => handleOperation('÷')}>
              ÷
            </Button>

            <Button variant="outline" onClick={() => handleNumber('7')}>7</Button>
            <Button variant="outline" onClick={() => handleNumber('8')}>8</Button>
            <Button variant="outline" onClick={() => handleNumber('9')}>9</Button>
            <Button variant="outline" onClick={() => handleOperation('×')}>×</Button>

            <Button variant="outline" onClick={() => handleNumber('4')}>4</Button>
            <Button variant="outline" onClick={() => handleNumber('5')}>5</Button>
            <Button variant="outline" onClick={() => handleNumber('6')}>6</Button>
            <Button variant="outline" onClick={() => handleOperation('-')}>-</Button>

            <Button variant="outline" onClick={() => handleNumber('1')}>1</Button>
            <Button variant="outline" onClick={() => handleNumber('2')}>2</Button>
            <Button variant="outline" onClick={() => handleNumber('3')}>3</Button>
            <Button variant="outline" onClick={() => handleOperation('+')}>+</Button>

            <Button variant="outline" onClick={() => handleNumber('0')} className="col-span-2">
              0
            </Button>
            <Button variant="outline" onClick={handleDecimal}>.</Button>
            <Button variant="default" onClick={handleEquals}>=</Button>
          </div>

          {/* Advanced Functions */}
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={handleSquareRoot}>
              √
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleOperation('%')}>
              %
            </Button>
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="border-t pt-2">
              <div className="text-xs font-semibold mb-1 text-muted-foreground">History</div>
              <ScrollArea className="h-20">
                <div className="space-y-1">
                  {history.map((entry, index) => (
                    <div 
                      key={index}
                      className="text-xs text-muted-foreground cursor-pointer hover:text-foreground"
                      onClick={() => {
                        const result = entry.split('=')[1]?.trim();
                        if (result) {
                          setDisplay(result);
                          setNewNumber(true);
                        }
                      }}
                    >
                      {entry}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
