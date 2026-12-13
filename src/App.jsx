import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Eye,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  ScanEye,
  Focus,
  Activity,
  Instagram,
  Facebook,
  X,
  CheckCircle2,
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const EXAMS = [
  {
    num: '01',
    title: 'Consultations Adultes & Enfants',
    desc: 'Bilan ophtalmologique complet, réfraction de précision et dépistage précoce des troubles visuels pédiatriques.',
    icon: Eye,
  },
  {
    num: '02',
    title: 'Champ Visuel Automatisé',
    desc: 'Exploration fine du champ de vision pour le diagnostic et le suivi rigoureux du glaucome.',
    icon: Focus,
  },
  {
    num: '03',
    title: 'Angiographie Rétinienne',
    desc: 'Imagerie vasculaire haute définition de la rétine, essentielle dans le suivi des patients diabétiques.',
    icon: ScanEye,
  },
  {
    num: '04',
    title: 'Échographie Oculaire & Biométrie',
    desc: 'Mesure ultrasonore du globe oculaire et calcul d’implant cristallinien avant chirurgie de la cataracte.',
    icon: Activity,
  },
];

const PHONES = [
  { label: 'Ligne Principale', num: '021 56 22 26', href: 'tel:+21321562226' },
  { label: 'Mobile & RDV', num: '0556 36 18 20', href: 'tel:+213556361820' },
  { label: 'Accueil Clinique', num: '023 56 20 52', href: 'tel:+21323562052' },
];

export default function App() {
  const rootRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 550);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bento-cell', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.45,
      });
      gsap.utils.toArray('.exam-row').forEach((row) => {
        gsap.from(row, {
          x: -24,
          opacity: 0,
          duration: 0.75,
          scrollTrigger: { trigger: row, start: 'top 86%', once: true },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 2000);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#070A0F] text-[#E2E8F0]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04060A]"
          >
            <BrandLogo />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070A0F]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#">
            <BrandLogo />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-slate-400">
            <a href="#explorations" className="hover:text-[#38BDF8] transition-colors">
              Explorations
            </a>
            <a href="#praticien" className="hover:text-[#38BDF8] transition-colors">
              Dr. Sekfali
            </a>
            <a href="#contact" className="hover:text-[#38BDF8] transition-colors">
              Horaires
            </a>
          </nav>
          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full border border-[#38BDF8]/50 bg-[#38BDF8]/10 text-[#38BDF8] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#38BDF8] hover:text-[#070A0F] transition-colors"
          >
            Rendez-vous
          </button>
        </div>
      </header>

      {/* Asymmetric Bento Grid Hero */}
      <section className="py-14 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-5">
          {/* Main Headline Bento Cell */}
          <div className="bento-cell lg:col-span-8 rounded-[2rem] border border-white/10 bg-[#0B1018] p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#38BDF8]">
                Birkhadem · Alger
              </span>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.01] text-white mt-4">
                Haute précision{' '}
                <span className="italic text-[#38BDF8]">oculaire</span> &amp; imagerie rétinienne.
              </h1>
              <p className="mt-6 text-slate-400 max-w-xl text-base sm:text-lg leading-relaxed">
                Dirigée par le <strong className="text-white font-medium">Dr. Amel Sekfali</strong>,
                la clinique assure consultations adultes &amp; enfants, suivi diabétique et explorations
                oculaires complètes.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#38BDF8] text-[#070A0F] px-7 py-3.5 text-sm font-semibold hover:bg-white transition-colors"
              >
                Prendre Rendez-vous
              </button>
              <a
                href="tel:+213556361820"
                className="rounded-full border border-white/20 px-7 py-3.5 text-sm text-white hover:border-[#38BDF8] transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                0556 36 18 20
              </a>
            </div>
          </div>

          {/* Right Column Stacked Bento Cells */}
          <div className="lg:col-span-4 grid gap-5">
            <div className="bento-cell rounded-[2rem] border border-white/10 bg-[#0B1018] overflow-hidden relative min-h-[210px]">
              <img
                src="/dr-sekfali.jpg"
                alt="Dr. Amel Sekfali — Clinique d'Ophtalmologie Aboubacer"
                className="w-full h-52 object-cover opacity-85"
              />
              <div className="p-5 flex items-center justify-between border-t border-white/10">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
                    Samedi – Jeudi
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    08:00–17:00 (Pause 13:00–14:00)
                  </div>
                </div>
                <Clock className="w-4 h-4 text-[#38BDF8]" />
              </div>
            </div>

            <div className="bento-cell rounded-[2rem] border border-white/10 bg-[#0B1018] p-7 flex flex-col justify-between">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Réseaux Officiels
              </div>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/clinique_aboubacer/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-sm hover:bg-[#38BDF8] hover:text-[#070A0F] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Instagram className="w-4 h-4" /> @clinique_aboubacer
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100094221746380"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-sm hover:bg-[#38BDF8] hover:text-[#070A0F] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Facebook className="w-4 h-4" /> Page Facebook
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explorations Rows */}
      <section id="explorations" className="py-20 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-12">
            Explorations &amp; Soins Spécialisés
          </h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {EXAMS.map((exam) => {
              const Icon = exam.icon;
              return (
                <div
                  key={exam.num}
                  className="exam-row py-8 grid md:grid-cols-12 gap-6 items-center hover:bg-white/[0.02] px-4 transition-colors"
                >
                  <div className="md:col-span-2 flex items-center gap-4">
                    <span className="font-mono text-xs text-[#38BDF8]">{exam.num}</span>
                    <Icon className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <div className="md:col-span-4 font-display text-2xl sm:text-3xl text-white">
                    {exam.title}
                  </div>
                  <div className="md:col-span-5 text-sm text-slate-400">{exam.desc}</div>
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      onClick={() => setModalOpen(true)}
                      aria-label={`Réserver ${exam.title}`}
                      className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#38BDF8] hover:text-[#070A0F] transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Contact */}
      <section id="contact" className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5">
          {PHONES.map((p) => (
            <a
              key={p.num}
              href={p.href}
              className="rounded-3xl border border-white/10 bg-[#0B1018] p-7 hover:border-[#38BDF8] transition-colors"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-[#38BDF8]">{p.label}</div>
              <div className="font-display text-3xl text-white mt-2">{p.num}</div>
            </a>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-5 rounded-3xl border border-white/10 bg-[#0B1018] p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <MapPin className="w-5 h-5 text-[#38BDF8]" />
            <span>N°8, Coopérative Les Platanes, Birkhadem, Alger</span>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Clinique+Aboubacer+Birkhadem+Alger"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#38BDF8] text-[#070A0F] px-6 py-2.5 text-sm font-semibold hover:bg-white transition-colors inline-flex items-center gap-2"
          >
            Itinéraire Maps <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Clinique d&apos;Ophtalmologie Aboubacer — Dr. Amel Sekfali.</span>
          <span>Birkhadem, Alger</span>
        </div>
      </footer>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0D131D] border border-white/15 rounded-3xl max-w-lg w-full p-8 relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#38BDF8] mx-auto mb-4" />
                  <h3 className="font-display text-3xl text-white">Demande envoyée</h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl text-white">Demande de Rendez-vous</h3>
                  <select className="w-full rounded-xl bg-[#070A0F] border border-white/15 px-4 py-3 text-sm text-white">
                    {EXAMS.map((e) => (
                      <option key={e.num}>{e.title}</option>
                    ))}
                  </select>
                  <input required type="text" placeholder="Nom et prénom" className="w-full rounded-xl bg-[#070A0F] border border-white/15 px-4 py-3 text-sm text-white" />
                  <input required type="tel" placeholder="Téléphone" className="w-full rounded-xl bg-[#070A0F] border border-white/15 px-4 py-3 text-sm text-white" />
                  <button type="submit" className="w-full rounded-full bg-[#38BDF8] text-[#070A0F] py-3.5 text-sm font-semibold">
                    Valider
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
