import React from 'react';
import { ObituaryData } from '../types';

export const WhimsicalTemplate = ({ data }: { data: ObituaryData }) => {
  return (
    <div className="theme-whimsical min-h-full font-sans">
      <header className="relative overflow-hidden pt-16 pb-24 px-4 text-center">
        <div className="absolute top-10 left-10 text-whimsical-yellow opacity-30 floating-icon">
          <svg fill="currentColor" height="40" viewBox="0 0 24 24" width="40"><path d="M12 1L14.39 8.26H22L15.81 12.74L18.19 20L12 15.52L5.81 20L8.19 12.74L2 8.26H9.61L12 1Z"></path></svg>
        </div>
        <div className="absolute bottom-10 right-10 text-whimsical-sky opacity-20 floating-icon" style={{ animationDelay: '1s' }}>
          <svg fill="currentColor" height="40" viewBox="0 0 24 24" width="60"><path d="M17.5,19c-3.037,0-5.5-2.463-5.5-5.5c0-0.106,0.003-0.211,0.009-0.316C10.74,12.44,9.406,12,8,12c-2.761,0-5,2.239-5,5 c0,2.761,2.239,5,5,5h9.5c2.485,0,4.5-2.015,4.5-4.5S19.985,13,17.5,13c-0.177,0-0.349,0.011-0.519,0.031 C16.48,10.74,14.44,9,12,9c-0.106,0-0.211,0.003-0.316,0.009C10.44,6.74,8.44,5,6,5C3.239,5,1,7.239,1,10c0,2.761,2.239,5,5,5h1.5"></path></svg>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-6 inline-block p-1 bg-gradient-to-tr from-whimsical-yellow via-primary to-whimsical-sky rounded-full">
            <img alt="Main Portrait" className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-slate-900 object-cover" src={data.imageUrl} referrerPolicy="no-referrer" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">{data.name}</h1>
          <p className="text-xl md:text-2xl font-medium text-whimsical-sky mb-2">{data.dates}</p>
          <p className="text-slate-400 italic">{data.quote}</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2 space-y-8">
            <article className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-xl">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <span className="text-whimsical-orange">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </span>
                Our Little Explorer's Journey
              </h2>
              <div className="prose prose-invert prose-lg max-w-none text-slate-300">
                {data.biography.map((para, i) => <p key={i} className="mb-4">{para}</p>)}
              </div>
            </article>
          </section>

          <aside>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border-l-4 border-whimsical-yellow">
              <h3 className="text-lg font-bold mb-4 text-whimsical-yellow uppercase tracking-wider">A Celebration of Life</h3>
              <div className="space-y-6 text-slate-300">
                <div>
                  <p className="font-semibold text-white">{data.service1Title}</p>
                  <p>{data.service1Date}</p>
                  <p>{data.service1Location}</p>
                </div>
                <div>
                  <p className="font-semibold text-white">{data.service2Title}</p>
                  <p>{data.service2Date}</p>
                  <p>{data.service2Location}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-slate-800 py-12 text-center text-slate-500">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex justify-center gap-4 mb-6">
            <span className="text-whimsical-yellow">✦</span>
            <span className="text-whimsical-sky">✦</span>
            <span className="text-whimsical-orange">✦</span>
          </div>
          <p className="mb-4">{data.donationText}</p>
          <p className="text-xs uppercase tracking-widest">Always in our hearts • {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};
