import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Pause, Play, Leaf, Heart, ShieldCheck } from 'lucide-react';
import { center } from './config';
import { Photo } from '../components/Photo';
import { WhatsAppButton } from './Shared';
export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [allowed, setAllowed] = useState(false),
    [ready, setReady] = useState(false),
    [playing, setPlaying] = useState(false),
    [failed, setFailed] = useState(false);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & {
      connection?: {
        saveData?: boolean;
      };
    }).connection;
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      if (query.matches || connection?.saveData) {
        video.current?.pause();
        setAllowed(false);
        setReady(false);
      } else {
        timer = setTimeout(() => setAllowed(true), 350);
      }
    };
    update();
    query.addEventListener('change', update);
    return () => {
      clearTimeout(timer);
      query.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (!allowed || ready || failed) return;
    const timeout = setTimeout(() => setFailed(true), 12000);
    return () => clearTimeout(timeout);
  }, [allowed, ready, failed]);
  useEffect(() => {
    const element = video.current;
    if (!allowed || failed || !element) return;
    let inView = true;
    const syncPlayback = () => {
      if (document.hidden || !inView || userPaused.current) element.pause();
      else element.play().catch(() => { /* The visible play control handles autoplay restrictions. */ });
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.05 });
    observer.observe(element);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      element.pause();
    };
  }, [allowed, failed]);
  return <section className="care-hero hero" aria-label="Welcome to Paw and Pine"><div className="care-hero-media"><Photo src={center.heroPoster} loading="eager" alt="Dogs enjoying a natural outdoor setting; illustrative photography" />{allowed && !failed && <video ref={video} src={center.heroVideo} poster={center.heroPoster} muted autoPlay loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} className={ready ? 'video-ready' : ''} onPlaying={() => {
        setReady(true);
        setPlaying(true);
      }} onPause={() => setPlaying(false)} onError={() => setFailed(true)} onLoadedData={() => setReady(true)} />}<div className="care-hero-overlay" /></div><div className="care-hero-content"><span className="eyebrow"><span /> A GOOD PLACE TO BE A PET</span><h1>Where Every Tail<br /> Finds Its <em>Happy Place.</em></h1><p>Thoughtful care, joyful activities, and a safe, welcoming space for your furry family members.</p><div className="hero-ctas"><Link to="/book-now" className="button button-light">Book Now <ArrowUpRight size={18} /></Link><Link to="/services" className="button hero-outline">Explore Services <ArrowRight size={17} /></Link></div><div className="hero-whatsapp"><WhatsAppButton /></div></div><div className="care-hero-bottom"><span>MORE THAN CARE. A FEELING OF HOME.</span>{allowed && !failed && <button className="video-control" aria-label={playing ? 'Pause background video' : 'Play background video'} onClick={() => {
        userPaused.current = playing;
        if (playing) video.current?.pause();else video.current?.play().catch(() => setFailed(true));
      }}>{playing ? <Pause size={15} /> : <Play size={15} />}<span>{playing ? 'Pause film' : 'Play film'}</span></button>}{failed && <span className="video-fallback-note">Still photography · film unavailable</span>}</div><div className="care-hero-trust"><span><Leaf size={19} />Thoughtful care planning</span><span><Heart size={19} />Individual needs in mind</span><span><ShieldCheck size={19} />Clear conversations first</span></div></section>;
}
