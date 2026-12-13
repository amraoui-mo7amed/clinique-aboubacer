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
  Sparkles,
  Focus,
  Activity,
  Instagram,
  Facebook,
  X,
  CheckCircle2,
} from 'lucide-react';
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
    desc: 'Exploration fine du champ de vision pour le diagnostic et le suivi rigoureux du glaucome et des neuropathies.',
    icon: Focus,
  },
  {
    num: '03',
    title: 'Angiographie Rétinienne',
    desc: 'Imagerie vasculaire haute définition de la rétine, essentielle dans la prise en charge des patients diabétiques.',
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
  const scrollProgress = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 650);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      gsap.from('.optic-hero', {
        y: 36,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.55,
      });

      gsap.utils.toArray('.exam-row').forEach((row) => {
        gsap.from(row, {
          x: -30,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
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
    }, 2200);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#070A0F] text-[#E2E8F0] selection:bg-[#38BDF8] selection:text-[#070A0F]">
      {/* Optical Iris Preloader */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04060A]"
          >
            <div className="w-20 h-20 rounded-full border border-[#38BDF8]/50 flex items-center justify-center animate-pulse">
              <div className="w-8 h-8 rounded-full bg-[#38BDF8]/30 border border-[#38BDF8]" />
            </div>
            <p className="mt-6 font-display text-3xl tracking-wide text-white">
              Clinique Aboubacer
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.35em] text-[#38BDF8]">
              Ophtalmologie · Dr. Amel Sekfali
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070A0F]/75 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 flex items-center justify-center text-[#38BDF8]">
              <Eye className="w-4 h-4" />
            </span>
            <div>
              <span className="font-display text-xl sm:text-2xl font-semibold text-white block leading-none">
                Aboubacer
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#38BDF8]">
                Ophtalmologie
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-slate-400">
            <a href="#explorations" className="hover:text-[#38BDF8] transition-colors">
              Explorations
            </a>
            <a href="#praticien" className="hover:text-[#38BDF8] transition-colors">
              Dr. Sekfali
            </a>
            <a href="#contact" className="hover:text-[#38BDF8] transition-colors">
              Horaires &amp; Accès
            </a>
          </nav>

          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full border border-[#38BDF8]/50 bg-[#38BDF8]/10 text-[#38BDF8] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#38BDF8] hover:text-[#070A0F] transition-all duration-300"
          >
            Rendez-vous
          </button>
        </div>
      </header>

      {/* Hero with 3D Optical Lens */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(56,189,248,0.12),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full px-6 py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 z-10">
            <div className="optic-hero inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#38BDF8] mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              Birkhadem · Alger
            </div>

            <h1 className="optic-hero font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-white">
              Haute précision{' '}
              <span className="italic text-[#38BDF8]">oculaire</span> &amp; imagerie rétinienne.
            </h1>

            <p className="optic-hero mt-6 text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              Sous la direction du <strong className="text-white font-medium">Dr. Amel Sekfali</strong>, la Clinique d&apos;Ophtalmologie Aboubacer réunit expertise clinique et plateau d&apos;exploration diagnostique de pointe.
            </p>

            <div className="optic-hero mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#38BDF8] text-[#070A0F] px-7 py-4 text-sm font-semibold hover:bg-white transition-colors"
              >
                Prendre Rendez-vous
              </button>
              <a
                href="tel:+213556361820"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                0556 36 18 20
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative optic-hero">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2.25rem] border border-[#38BDF8]/25 bg-[#0B1018]/90 p-8 sm:p-10 relative overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-[#38BDF8]/15 pointer-events-none" />
              <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full border border-[#38BDF8]/20 pointer-events-none" />

              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
                    Direction Médicale
                  </span>
                  <div className="font-display text-3xl text-white mt-1">
                    Dr. Amel Sekfali
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 flex items-center justify-center text-[#38BDF8]">
                  <ScanEye className="w-6 h-6" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Champ Visuel Automatisé',
                  'Angiographie Rétinienne',
                  'Échographie Oculaire',
                  'Biométrie & Implant',
                ].map((exam) => (
                  <div
                    key={exam}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-slate-200"
                  >
                    {exam}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <span>Samedi – Jeudi · 08:00 – 17:00</span>
                <span className="text-[#38BDF8] font-medium">Birkhadem, Alger</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explorations & Care */}
      <section id="explorations" className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#38BDF8]">
              Plateau Technique
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">
              Explorations &amp; Soins Spécialisés
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {EXAMS.map((exam) => {
              const Icon = exam.icon;
              return (
                <div
                  key={exam.num}
                  className="exam-row py-8 sm:py-10 grid md:grid-cols-12 gap-6 items-center group hover:bg-white/[0.02] px-4 rounded-2xl transition-colors"
                >
                  <div className="md:col-span-2 flex items-center gap-4">
                    <span className="font-mono text-xs text-[#38BDF8]">{exam.num}</span>
                    <div className="w-11 h-11 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/25 flex items-center justify-center text-[#38BDF8]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl sm:text-3xl text-white group-hover:text-[#38BDF8] transition-colors">
                      {exam.title}
                    </h3>
                  </div>
                  <div className="md:col-span-5 text-sm text-slate-400 leading-relaxed">
                    {exam.desc}
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      onClick={() => setModalOpen(true)}
                      aria-label={`Réserver ${exam.title}`}
                      className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-slate-300 group-hover:bg-[#38BDF8] group-hover:text-[#070A0F] group-hover:border-[#38BDF8] transition-all"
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

      {/* Doctor Spotlight & Socials */}
      <section id="praticien" className="py-24 px-6 bg-[#0B1018]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.25em] text-[#38BDF8]">
              Direction Médicale
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">
              Dr. Amel Sekfali — Ophtalmologue
            </h2>
            <p className="mt-6 text-slate-400 leading-relaxed max-w-2xl">
              Une attention particulière est portée au suivi des patients diabétiques, à la
              prévention des atteintes rétiniennes et à la précision du calcul d&apos;implant
              oculaire, avec un accueil dédié aux adultes comme aux enfants.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://www.instagram.com/clinique_aboubacer/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-3 text-sm text-white hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @clinique_aboubacer
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100094221746380"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-3 text-sm text-white hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Page Facebook
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-[#38BDF8]/25 bg-[#070A0F] p-8">
            <div className="text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
              Horaires d&apos;Ouverture
            </div>
            <div className="mt-4 font-display text-3xl text-white">Samedi – Jeudi</div>
            <div className="mt-2 text-lg text-slate-300">08:00 — 17:00</div>
            <div className="mt-1 text-sm text-slate-500">Pause méridienne : 13:00 – 14:00</div>
            <div className="mt-6 pt-6 border-t border-white/10 flex items-start gap-3 text-sm text-slate-300">
              <MapPin className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
              <span>N°8, Coopérative Les Platanes, Birkhadem, Alger</span>
            </div>
          </div>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {PHONES.map((p) => (
              <a
                key={p.num}
                href={p.href}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#38BDF8] transition-colors"
              >
                <div className="text-xs uppercase tracking-[0.2em] text-[#38BDF8]">{p.label}</div>
                <div className="font-display text-3xl text-white mt-3">{p.num}</div>
              </a>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-[#0D131D] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Clock className="w-6 h-6 text-[#38BDF8]" />
              <div>
                <div className="text-white font-medium">Localisation GPS — Birkhadem</div>
                <div className="text-sm text-slate-400">
                  N°8, Coopérative Les Platanes, Birkhadem, Algiers
                </div>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Clinique+Aboubacer+Birkhadem+Alger"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#38BDF8] text-[#070A0F] px-6 py-3 text-sm font-semibold hover:bg-white transition-colors inline-flex items-center gap-2 shrink-0"
            >
              <span>Itinéraire Maps</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Clinique d&apos;Ophtalmologie Aboubacer — Dr. Amel Sekfali.</span>
          <span>Birkhadem, Alger</span>
        </div>
      </footer>

      {/* Modal */}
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
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#38BDF8] hover:text-[#070A0F] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#38BDF8] mx-auto mb-4" />
                  <h3 className="font-display text-3xl text-white">Demande envoyée</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Le secrétariat du Dr. Sekfali vous rappellera aux horaires d&apos;ouverture.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl text-white">Demande de Rendez-vous</h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                    Clinique Aboubacer · Birkhadem
                  </p>
                  <select className="w-full rounded-xl bg-[#070A0F] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]">
                    {EXAMS.map((e) => (
                      <option key={e.num}>{e.title}</option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="Nom et prénom"
                    className="w-full rounded-xl bg-[#070A0F] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Numéro de téléphone"
                    className="w-full rounded-xl bg-[#070A0F] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#38BDF8] text-[#070A0F] py-3.5 text-sm font-semibold hover:bg-white transition-colors"
                  >
                    Valider la demande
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
