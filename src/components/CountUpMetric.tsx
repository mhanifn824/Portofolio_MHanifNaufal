import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { HeroKpiItem, Language } from '../types/portfolio';

interface CountUpMetricProps {
  item: HeroKpiItem;
  lang: Language;
}

export const CountUpMetric: React.FC<CountUpMetricProps> = ({ item, lang }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const [currentValue, setCurrentValue] = useState<number>(
    item.type === 'sdlc-reduction' && item.startValue ? item.startValue : 0
  );

  useEffect(() => {
    if (!isInView) return;

    const from = item.type === 'sdlc-reduction' && item.startValue ? item.startValue : 0;
    const to = item.targetValue;
    const durationMs = 1100;
    let startTime: number | null = null;
    let frameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = from + (to - from) * eased;
      setCurrentValue(nextVal);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        setCurrentValue(to);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, item]);

  const formatMetric = () => {
    if (item.type === 'sdlc-reduction') {
      const rounded = Math.round(currentValue);
      return (
        <span className="flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-[#475569] dark:text-[#94A3B8]">291</span>
          <span className="text-[#1D6396] dark:text-[#38BDF8]">→</span>
          <span>{rounded}</span>
          <span className="text-sm font-semibold tracking-normal sm:text-base">Man-Days</span>
        </span>
      );
    }

    if (item.type === 'records-audited') {
      const rounded = Math.round(currentValue);
      const formatted =
        lang === 'id'
          ? rounded.toLocaleString('id-ID')
          : rounded.toLocaleString('en-US');
      return (
        <span>
          {formatted}
          {item.suffix || ''}
        </span>
      );
    }

    if (item.type === 'ewtp-progress') {
      const fixed = currentValue.toFixed(2);
      const displayVal = lang === 'id' ? fixed.replace('.', ',') : fixed;
      const variance = lang === 'id' ? '(+14,33%)' : '(+14.33%)';
      return (
        <span className="flex flex-wrap items-baseline gap-x-1.5">
          <span>{displayVal}%</span>
          <span className="text-sm font-semibold text-[#1D6396] dark:text-[#38BDF8] sm:text-base">
            {variance}
          </span>
        </span>
      );
    }

    // academic-gpa
    const gpaFixed = currentValue.toFixed(2);
    return (
      <span className="flex items-baseline gap-x-1.5">
        <span>{gpaFixed}</span>
        <span className="text-sm font-medium text-[#64748B] dark:text-[#94A3B8] sm:text-base">
          / 4.00
        </span>
      </span>
    );
  };

  return (
    <div
      ref={ref}
      className="font-mono text-2xl font-bold tracking-tight text-[#0F2744] dark:text-[#F1F5F9] sm:text-[26px]"
    >
      {formatMetric()}
    </div>
  );
};
