"use client";

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

/** Fotografias acompanham o percurso sem interceptar a rolagem ou esconder conteúdo. */
export function SpaceMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('.hero-slides, .intro-photo-wrap, .category-card, .history-img, .end-cta'));
    let frame = 0;
    const visible = new Set<HTMLElement>();
    const reset = () => scenes.forEach(scene => scene.style.removeProperty('--space-shift'));
    const paint = () => {
      frame = 0;
      if (preference.matches) {reset(); return;}
      visible.forEach(scene => {
        const rect = scene.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, (window.innerHeight / 2 - rect.top - rect.height / 2) / window.innerHeight));
        scene.style.setProperty('--space-shift', `${(progress * 34).toFixed(2)}px`);
      });
    };
    const schedule = () => {if (!frame) frame = window.requestAnimationFrame(paint);};
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target as HTMLElement) : visible.delete(entry.target as HTMLElement));
      schedule();
    }, {rootMargin: '80px'});
    scenes.forEach(scene => observer.observe(scene));
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
      observer.disconnect();
      reset();
    };
  }, [pathname]);
  return null;
}
