import {useState} from 'react';
import { Link } from '../router';
import { Heart, ArrowUpRight } from 'lucide-react';
import { pets, img } from '../catalog';
import { Photo } from './Photo';
export function PetCard({p}:{p:typeof pets[number]}) {
 const [liked,setLiked]=useState(false);
 return <article className="pet-card"><Link to={`/pets/${p.id}`} className="pet-card-link"><div className="pet-photo"><Photo loading="lazy" alt={p.name} src={img(p.image,620)}/><span className="pet-tag">{p.tag}</span></div><div className="pet-info"><div><h3>{p.name}</h3><span>{p.breed}</span></div><div className="pet-meta"><span>{p.age}</span><i/><span>{p.gender}</span></div><div className="pet-card-foot"><span>{p.id==='pippin'?'Sample adoption enquiry':'Sample sale listing'} · verify with us</span><ArrowUpRight size={16}/></div></div></Link><button className={'heart-btn '+(liked?'is-liked':'')} aria-label={(liked?'Unsave ':'Save ')+p.name} aria-pressed={liked} onClick={()=>setLiked(v=>!v)}><Heart size={17} fill={liked?'currentColor':'none'}/></button></article>
}
