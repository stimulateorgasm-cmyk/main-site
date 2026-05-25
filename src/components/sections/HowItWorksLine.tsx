import { useRef, useState, useEffect, useMemo, useCallback } from 'react';

interface HowItWorksLineProps {
  className?: string;
  containerRef: React.RefObject<HTMLDivElement>;
  circleRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  visibleSteps: number;
}

export function HowItWorksLine({ 
  className = '', 
  containerRef,
  circleRefs,
  visibleSteps 
}: HowItWorksLineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [pathData, setPathData] = useState('');
  const [pathLength, setPathLength] = useState(0);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  const calculatePath = useCallback(() => {
    if (!containerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const points: { x: number; y: number }[] = [];
    
    circleRefs.current.forEach((el) => {
      if (el) {
        const rect = el.getBoundingClientRect();
        points.push({
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
        });
      }
    });

    if (points.length < 2) return;

    setContainerSize({ width: containerRect.width, height: containerRect.height });

    // Build a smooth path connecting all circle centers
    // Using straight vertical lines + rounded horizontal transitions
    const parts: string[] = [];
    const r = 24; // corner radius
    
    parts.push(`M ${points[0].x},${points[0].y}`);

    for (let i = 0; i < points.length - 1; i++) {
      const cur = points[i];
      const next = points[i + 1];
      
      const dx = next.x - cur.x;
      const dy = next.y - cur.y;
      
      if (Math.abs(dx) < 10) {
        // Same column — straight line down
        parts.push(`L ${next.x},${next.y}`);
      } else {
        // Different columns — go down, turn horizontal, go across, turn down
        const midY = cur.y + dy * 0.45;
        const dirX = dx > 0 ? 1 : -1;
        
        // Down to corner
        parts.push(`L ${cur.x},${midY - r}`);
        // Round corner toward horizontal
        parts.push(`Q ${cur.x},${midY} ${cur.x + dirX * r},${midY}`);
        // Horizontal to other side
        parts.push(`L ${next.x - dirX * r},${midY}`);
        // Round corner going down
        parts.push(`Q ${next.x},${midY} ${next.x},${midY + r}`);
        // Down to next point
        parts.push(`L ${next.x},${next.y}`);
      }
    }

    setPathData(parts.join(' '));
  }, [containerRef, circleRefs]);

  // Measure path length after path data changes
  useEffect(() => {
    if (pathRef.current && pathData) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, [pathData]);

  // Calculate on mount, resize, and when circles might change
  useEffect(() => {
    const timer = setTimeout(calculatePath, 150);
    window.addEventListener('resize', calculatePath);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculatePath);
    };
  }, [calculatePath]);

  // Recalculate whenever visibleSteps changes (circles may have appeared)
  useEffect(() => {
    if (visibleSteps > 0) {
      const timer = setTimeout(calculatePath, 50);
      return () => clearTimeout(timer);
    }
  }, [visibleSteps, calculatePath]);

  const visibleLength = useMemo(() => {
    if (pathLength === 0 || visibleSteps === 0) return 0;
    if (visibleSteps >= 9) return pathLength;
    return (visibleSteps / 9) * pathLength;
  }, [pathLength, visibleSteps]);

  const dashOffset = pathLength - visibleLength;

  if (!pathData || containerSize.width === 0) return null;

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox={`0 0 ${containerSize.width} ${containerSize.height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMin meet"
      style={{ overflow: 'visible' }}
    >
      <path
        ref={pathRef}
        d={pathData}
        stroke="hsl(var(--primary))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.35"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
        style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
      />
    </svg>
  );
}
