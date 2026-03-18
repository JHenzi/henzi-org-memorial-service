import React from 'react';
import { ObituaryData } from '../types';

export const NatureTemplate = ({ data }: { data: ObituaryData }) => {
  return (
    <div className="theme-nature min-h-full font-sans antialiased">
      <header className="max-w-4xl mx-auto px-6 pt-12 pb-24 text-center">
        <div className="mb-8 relative inline-block">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-primary/30 p-2 mx-auto">
            <img alt="Portrait" className="w-full h-full object-cover rounded-full shadow-2xl" src={data.imageUrl} referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-nature-sage p-3 rounded-full text-white">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-light mb-4">{data.name}</h1>
        <p className="text-xl text-nature-stone italic mb-6">{data.quote}</p>
        <p className="text-lg text-slate-400">{data.dates}</p>
      </header>

      <main className="max-w-6xl mx-auto px-6 space-y-24 pb-24">
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-light tracking-wide uppercase border-b border-primary/30 inline-block mb-6 text-primary">A Beautiful Journey</h2>
            <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
              {data.biography.map((para, i) => <p key={i}>{para}</p>)}
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="bg-slate-800/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <img alt="Candid Moment" className="w-full h-auto rounded-xl" src={data.imageUrl} referrerPolicy="no-referrer" />
            </div>
          </div>
        </section>

        <section className="bg-slate-800/40 backdrop-blur-md rounded-xl p-8 md:p-12 border border-white/10">
          <div className="text-center mb-12">
            <h2 className="font-light tracking-wide uppercase border-b border-primary/30 inline-block mb-2 text-primary">Services & Gathering</h2>
            <p className="text-slate-400">Honoring a life rooted in love</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-white/5 rounded-xl hover:bg-white/5 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">{data.service1Title}</h3>
              <p className="text-nature-stone text-sm mb-4">{data.service1Date}</p>
              <p className="text-slate-400 text-sm">{data.service1Location}</p>
            </div>
            
            <div className="text-center p-6 border border-white/5 rounded-xl hover:bg-white/5 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">{data.service2Title}</h3>
              <p className="text-nature-stone text-sm mb-4">{data.service2Date}</p>
              <p className="text-slate-400 text-sm">{data.service2Location}</p>
            </div>

            <div className="text-center p-6 border border-white/5 rounded-xl hover:bg-white/5 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">Tribute Gifts</h3>
              <p className="text-slate-400 text-sm mt-4">{data.donationText}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-800/40 backdrop-blur-md mt-12 py-12 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="text-nature-stone text-xs tracking-widest uppercase">Forever In Our Hearts</p>
          <p className="text-slate-500 text-[10px]">© {new Date().getFullYear()} Memorial Tributes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
