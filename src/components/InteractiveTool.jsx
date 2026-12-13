import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, Eye, Phone } from 'lucide-react';

const EXAMS_PREP = [
  {
    id: 'diabete',
    title: 'Suivi Diabétique & Angiographie',
    duration: '45 – 60 min',
    dilation: 'Dilatation pupillaire probable',
    checklist: [
      'Ne conduisez pas après l’examen (vision floue pendant 2 à 3 heures)',
      'Apportez votre dernier bilan glycémique (HbA1c) et ordonnances',
      'Signalez toute allergie connue avant une angiographie rétinienne',
    ],
  },
  {
    id: 'biometrie',
    title: 'Biométrie & Calcul d’Implant',
    duration: '30 min',
    dilation: 'Mesure haute précision',
    checklist: [
      'Retirez vos lentilles souples 24h à 48h avant l’examen (7 jours si rigides)',
      'Apportez votre dossier ophtalmologique et correction optique actuelle',
      'Examen indolore sans contact oculaire direct',
    ],
  },
  {
    id: 'champ',
    title: 'Champ Visuel Automatisé',
    duration: '20 – 30 min',
    dilation: 'Sans dilatation préalable',
    checklist: [
      'Apportez vos lunettes de vue récentes (vision de près et de loin)',
      'Reposez vos yeux avant la séance pour une concentration optimale',
      'Apportez vos anciens relevés de champ visuel pour comparaison',
    ],
  },
  {
    id: 'enfant',
    title: 'Consultation Enfant & Adulte',
    duration: '20 – 30 min',
    dilation: 'Selon âge et bilan',
    checklist: [
      'Apportez les anciennes lunettes et le carnet de santé pour les enfants',
      'Évitez les créneaux de pause méridienne (13:00 – 14:00)',
      'Confirmez votre horaire au 0556 36 18 20',
    ],
  },
];

export default function InteractiveTool({ onBook }) {
  const [selected, setSelected] = useState(EXAMS_PREP[0]);
  const [checked, setChecked] = useState({});

  const toggle = (item) =>
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-[2.25rem] border border-[#38BDF8]/25 bg-[#0B1018] p-8 sm:p-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#38BDF8]">
              Préparateur de Visite
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-white mt-2">
              Préparez votre examen ophtalmologique
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-slate-300 bg-white/5 border border-white/10 rounded-full px-4 py-2">
            <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
            Sam – Jeu : 08:00–13:00 &amp; 14:00–17:00
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 grid gap-3">
            {EXAMS_PREP.map((exam) => (
              <button
                key={exam.id}
                onClick={() => setSelected(exam)}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  selected.id === exam.id
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-white'
                    : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="font-medium text-sm">{exam.title}</div>
                <div className="text-xs text-[#38BDF8] mt-1">{exam.dilation}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-3xl border border-white/10 bg-[#070A0F] p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[#38BDF8]">
                      Durée estimée : {selected.duration}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mt-1">
                      {selected.title}
                    </h3>
                  </div>
                  <Eye className="w-7 h-7 text-[#38BDF8]" />
                </div>

                <div className="mt-6 space-y-3">
                  <div className="text-xs uppercase tracking-widest text-slate-400">
                    Cochez avant de partir :
                  </div>
                  {selected.checklist.map((item) => {
                    const isDone = !!checked[item];
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggle(item)}
                        className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                          isDone
                            ? 'border-[#38BDF8]/50 bg-[#38BDF8]/10 text-white'
                            : 'border-white/10 bg-white/[0.02] text-slate-300'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDone ? 'text-[#38BDF8]' : 'text-slate-600'
                          }`}
                        />
                        <span className="text-sm">{item}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="tel:+213556361820"
                    className="text-sm text-[#38BDF8] hover:text-white inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    0556 36 18 20
                  </a>
                  <button
                    onClick={onBook}
                    className="rounded-full bg-[#38BDF8] text-[#070A0F] px-6 py-2.5 text-xs uppercase tracking-wider font-semibold hover:bg-white transition-colors"
                  >
                    Réserver cet examen
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
