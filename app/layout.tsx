import './globals.css';
import './spaces.css';
import './immersion.css';
import './creative.css';
import Script from 'next/script';
import 'leaflet/dist/leaflet.css';
import {Header,Footer} from '@/components/site-shell';
import type {Metadata} from 'next';
import {SpaceMotion} from '@/components/space-motion';
export const metadata:Metadata={title:'Acordare | O conforto transforma tudo',description:'Conceito demonstrativo de redesign da Acordare — móveis, colchões e ambientes que inspiram.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><Header/><main id="conteudo" tabIndex={-1}>{children}</main><Footer/><SpaceMotion/><Script src="/immersion.js" strategy="afterInteractive"/></body></html>}
