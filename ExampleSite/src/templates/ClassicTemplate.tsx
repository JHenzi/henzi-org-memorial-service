import React from 'react';
import { ObituaryData } from '../types';

export const ClassicTemplate = ({ data }: { data: ObituaryData }) => {
  return (
    <div className="theme-classic min-h-full font-sans antialiased">
      <div className="max-w-[800px] mx-auto px-6 py-16">
        <header className="text-center pb-8">
          <div className="mb-4">
            <span className="uppercase tracking-widest text-xs font-semibold text-primary">In Loving Memory</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-normal mb-2 text-white italic">{data.name}</h1>
          <p className="text-xl font-light text-slate-400 italic">{data.dates}</p>
        </header>

        <section className="text-center py-4">
          <div className="border border-white/10 p-3 inline-block rounded-lg">
            <img alt={`Portrait of ${data.name}`} className="w-full max-w-md h-auto grayscale hover:grayscale-0 transition-all duration-700 rounded-sm" src={data.imageUrl} referrerPolicy="no-referrer" />
          </div>
        </section>

        <main>
          <article className="prose prose-invert prose-lg mx-auto mt-12 max-w-none">
            <h2 className="text-3xl font-serif font-normal text-white mb-6 border-b border-white/10 pb-2">A Life of Light</h2>
            <div className="space-y-6 leading-relaxed font-light text-slate-300">
              {data.biography.map((para, i) => <p key={i}>{para}</p>)}
            </div>
          </article>

          <div className="border-t border-white/10 my-12"></div>

          <section className="grid md:grid-cols-2 gap-12">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-serif font-normal text-white mb-4">{data.service1Title}</h3>
              <p className="text-slate-400 mb-2">
                <strong className="text-slate-200">Date:</strong> {data.service1Date}
              </p>
              <p className="text-slate-400">
                {data.service1Location}
              </p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-serif font-normal text-white mb-4">{data.service2Title}</h3>
              <p className="text-slate-400 mb-2">
                <strong className="text-slate-200">Date:</strong> {data.service2Date}
              </p>
              <p className="text-slate-400">
                {data.service2Location}
              </p>
            </div>
          </section>
        </main>

        <footer className="text-center py-12 border-t border-white/10 mt-12">
          <p className="text-slate-400 text-sm mb-4">{data.donationText}</p>
          <p className="text-xs text-slate-600">© {new Date().getFullYear()} Classic & Timeless Memorials. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};
