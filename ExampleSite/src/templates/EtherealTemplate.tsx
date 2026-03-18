import React from 'react';
import { ObituaryData } from '../types';

export const EtherealTemplate = ({ data }: { data: ObituaryData }) => {
  return (
    <div className="theme-ethereal min-h-full font-sans antialiased">
      <header className="relative flex flex-col items-center justify-center pt-16 pb-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto z-10 animate-soft-fade">
          <div className="relative inline-block mb-10 group">
            <div className="absolute -inset-4 border border-primary/10 rounded-full scale-105 opacity-50"></div>
            <img alt="Honoring a precious life" className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl border-8 border-white filter contrast-75 brightness-105" src={data.imageUrl} referrerPolicy="no-referrer" />
          </div>
          <h1 className="font-serif italic text-4xl md:text-6xl text-slate-900 mb-4 tracking-tight">
            {data.name}
          </h1>
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm md:text-base font-medium tracking-[0.2em] uppercase text-primary mb-2">
              {data.dates}
            </p>
            <div className="h-px w-24 bg-primary/20 mb-4"></div>
            <p className="font-serif text-xl italic text-slate-500 max-w-lg leading-relaxed">
              {data.quote}
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <section className="mb-20 text-center md:text-left">
          <h2 className="font-serif text-3xl text-slate-800 mb-8 text-center border-b border-primary/10 pb-4 inline-block mx-auto">
            Our Precious Angel
          </h2>
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            {data.biography.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </section>
      </main>

      <section className="bg-white/60 py-24 px-6 border-y border-primary/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl text-slate-900">Celebration of Life</h3>
            <p className="text-slate-500 mt-2 italic">Honoring their beautiful journey</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </div>
              <h4 className="font-semibold text-slate-900 mb-1">{data.service1Title}</h4>
              <p className="text-slate-600">{data.service1Date}</p>
              <p className="text-slate-500 text-sm mt-2 italic">{data.service1Location}</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 21l-8.228-9.904A17.948 17.948 0 0112 3v18z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </div>
              <h4 className="font-semibold text-slate-900 mb-1">{data.service2Title}</h4>
              <p className="text-slate-600">{data.service2Date}</p>
              <p className="text-slate-500 text-sm mt-2 italic">{data.service2Location}</p>
            </div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-slate-500 text-sm">{data.donationText}</p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white/80 py-20 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <p className="font-serif italic text-2xl text-white mb-6">Rest Peacefully</p>
          <div className="h-px w-16 bg-white/20 mx-auto mb-6"></div>
          <p className="text-sm tracking-wide">
            © {new Date().getFullYear()} | Dedicated with love and deepest respect.
          </p>
        </div>
      </footer>
    </div>
  );
};
