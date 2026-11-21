import Link from 'next/link';
import {ResponsivePhoto} from '@/components/responsive-photo';
import {ASSETS} from '@/lib/data';

const rooms = [
  {name:'Estar junto.',label:'01 / SALA DE ESTAR',image:ASSETS.hero,slug:'sala-de-estar'},
  {name:'Encontrar a pausa.',label:'02 / DORMITÓRIOS',image:ASSETS.bedroom,slug:'dormitorios'},
  {name:'Compartilhar.',label:'03 / SALA DE JANTAR',image:ASSETS.dining,slug:'sala-de-jantar'}
];
export function RoomJourney() {
  return <section className="room-film" data-scroll-scene data-scene-offset="100" aria-labelledby="room-title">
    <div className="room-stage container">
      <div className="room-heading"><div><span className="eyebrow">UM ESPAÇO. MUITAS FORMAS DE VIVER.</span><h2 id="room-title">O ambiente muda.<br/><em>O seu jeito permanece.</em></h2></div><p>Estar, descansar, compartilhar. Três olhares para a casa, com espaço para a sua história.</p></div>
      <div className="room-composition" aria-hidden="true">{rooms.map(room=><figure className="room-print" key={room.slug}><ResponsivePhoto src={room.image} sizes="(max-width: 760px) 85vw, 55vw"/><figcaption><span>{room.label}</span><b>{room.name}</b></figcaption></figure>)}</div>
      <nav className="room-index" aria-label="Explorar os ambientes da sequência">{rooms.map(room=><Link key={room.slug} href={`/ambientes#${room.slug}`}>{room.label}<span aria-hidden="true">↗</span></Link>)}</nav>
    </div>
  </section>;
}
