import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

const routeSkin: Record<string, string> = {
  '/contact': 'contact', '/contacto': 'contact', '/contato': 'contact',
  '/que-hacemos': 'missionary-health', '/what-we-do': 'missionary-health',
  '/salud-digital': 'digital-health', '/digital-health': 'digital-health',
  '/faq': 'faq', '/volunteer': 'volunteer', '/donate': 'donate', '/donar': 'donate', '/doar': 'donate',
  '/legal': 'legal', '/privacy': 'legal', '/privacidad': 'legal', '/privacidade': 'legal', '/terms': 'legal', '/terminos': 'legal', '/termos': 'legal', '/cookies': 'legal', '/aviso-legal': 'legal', '/disclaimer': 'legal',
};

export function CinematicRouteSkin({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <div className={`mmc-route-skin mmc-route-skin--${routeSkin[pathname] ?? 'default'}`}>{children}</div>;
}
