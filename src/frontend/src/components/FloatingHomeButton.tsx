import { useState, useEffect, useRef } from 'react';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface FloatingHomeButtonProps {
  onNavigateHome: () => void;
}

export default function FloatingHomeButton({ onNavigateHome }: FloatingHomeButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [mode] = useState<'fixed' | 'draggable'>('fixed');
  const [visible] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDefaultPosition();
  }, []);

  const setDefaultPosition = () => {
    const defaultX = window.innerWidth - 80;
    const defaultY = window.innerHeight - 80;
    setPosition({ x: defaultX, y: defaultY });
  };

  useEffect(() => {
    const handleResize = () => {
      if (mode === 'draggable') {
        setPosition(prev => ({
          x: Math.min(prev.x, window.innerWidth - 64),
          y: Math.min(prev.y, window.innerHeight - 64)
        }));
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mode]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (mode !== 'draggable') return;
    
    e.preventDefault();
    setIsDragging(true);
    
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (mode !== 'draggable') return;
    
    e.preventDefault();
    setIsDragging(true);
    
    const touch = e.touches[0];
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || mode !== 'draggable') return;
      
      const newX = Math.max(0, Math.min(e.clientX - dragOffset.x, window.innerWidth - 64));
      const newY = Math.max(0, Math.min(e.clientY - dragOffset.y, window.innerHeight - 64));
      
      setPosition({ x: newX, y: newY });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || mode !== 'draggable') return;
      
      const touch = e.touches[0];
      const newX = Math.max(0, Math.min(touch.clientX - dragOffset.x, window.innerWidth - 64));
      const newY = Math.max(0, Math.min(touch.clientY - dragOffset.y, window.innerHeight - 64));
      
      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, dragOffset, position, mode]);

  const handleClick = () => {
    if (!isDragging) {
      onNavigateHome();
      toast.success('Navigated to home screen');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  if (!visible) return null;

  const buttonStyle = mode === 'draggable' 
    ? {
        position: 'fixed' as const,
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: 9999,
      }
    : {
        position: 'fixed' as const,
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 9999,
      };

  return (
    <Button
      ref={buttonRef}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onKeyDown={handleKeyDown}
      className="h-14 w-14 rounded-full shadow-2xl hover:shadow-glow transition-all duration-300 hover:scale-110 gradient-primary group"
      style={buttonStyle}
      aria-label="Navigate to home screen"
      title="Home (Drag to reposition)"
    >
      <Home className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
    </Button>
  );
}
