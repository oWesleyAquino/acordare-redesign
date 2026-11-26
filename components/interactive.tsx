"use client";

import {useState} from 'react';
import {ArrowLeft, ArrowRight, ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import {categories} from '@/lib/data';
import {ResponsivePhoto} from '@/components/responsive-photo';

export function EditorialSlider() {
  const [idx, setIdx] = useState(0);
  const items = [categories[0], categories[1], categories[2]];
  const item = items[idx];
  return <div className="editorial-slider">
    <div className="slider-image" key={item.slug}><ResponsivePhoto src={item.image} sizes="(max-width: 760px) 100vw, 60vw" />
      <span className="photo-tag">INSPIRAÇÃO 0{idx + 1}</span></div>
    <div className="slider-meta"><div><span className="eyebrow">DETALHES QUE ACOLHEM</span>
      <h3 aria-live="polite">{item.name}</h3><p>{item.desc}</p>
      <Link href={`/ambientes#${item.slug}`} className="text-link">Explorar ambientes <ArrowUpRight size={18} /></Link>
    </div><div className="slider-controls"><span>0{idx + 1} / 0{items.length}</span>
      <button type="button" aria-label="Imagem anterior" onClick={() => setIdx(current => (current + items.length - 1) % items.length)}><ArrowLeft size={19} /></button>
      <button type="button" aria-label="Próxima imagem" onClick={() => setIdx(current => (current + 1) % items.length)}><ArrowRight size={19} /></button>
    </div></div>
  </div>;
}

export function Gallery() {
  const [filter, setFilter] = useState('Todos');
  const labels = ['Todos', ...categories.map(category => category.name)];
  const filtered = categories.filter(category => filter === 'Todos' || filter === category.name);
  return <><div className="gallery-introduction"><span className="eyebrow">UM OLHAR PARA CADA AMBIENTE</span><h2>{filter === 'Todos' ? 'Encontre o seu jeito de morar.' : filter}</h2><p>Explore os espaços. Leve suas referências para uma conversa na loja.</p></div><div className="gallery-navigation"><div className="filters" role="group" aria-label="Filtrar ambientes">
    {labels.map(label => <button type="button" key={label} onClick={() => setFilter(label)} aria-pressed={filter === label}
      className={filter === label ? 'chosen' : ''}>{label}</button>)}
  </div><p className="gallery-count" role="status"><strong>{String(filtered.length).padStart(2,'0')}</strong> {filtered.length === 1 ? 'ambiente' : 'ambientes'}</p></div>
    <div className="gallery-grid creative-gallery" key={filter}>{filtered.map((category, index) => <Link href="/#lojas"
      className={`gallery-card gallery-${index}${category.image ? '' : ' is-pending'}`} id={category.slug} key={category.slug}>
      <div className="gallery-img"><span className="gallery-folio" aria-hidden="true">{String(categories.indexOf(category)+1).padStart(2,'0')} / ACORDARE</span>{category.image ? <ResponsivePhoto src={category.image} sizes="(max-width: 760px) 100vw, 50vw" /> : <span className="category-pending">Imagem em curadoria · sem representação fotográfica confirmada</span>}</div>
      <div className="gallery-bottom"><span><b>{category.name}</b><small>{category.desc}</small></span>
        <span className="round-arrow"><ArrowUpRight size={20} /></span></div>
    </Link>)}</div>
  </>;
}
