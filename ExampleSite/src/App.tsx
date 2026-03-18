import React, { useState } from 'react';
import { ObituaryData } from './types';
import { EtherealTemplate } from './templates/EtherealTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { WhimsicalTemplate } from './templates/WhimsicalTemplate';
import { NatureTemplate } from './templates/NatureTemplate';

const defaultData: ObituaryData = {
  name: 'Baby Evelyn Grace Sterling',
  dates: 'May 14, 2022 — October 28, 2023',
  quote: '"A brief life, a beautiful light, forever held in our hearts."',
  biography: [
    'In the quiet stillness of dawn, our beloved Evelyn Grace transitioned to the stars. Though her time with us was brief, the depth of the love she inspired was boundless. She taught us more about joy and resilience in eighteen months than we had learned in lifetimes.',
    'Evelyn loved the sound of wind chimes on the porch and the gentle touch of the morning sun. Her laughter was a melody that filled every corner of our home, a reminder of the pure, unadulterated beauty that exists in the smallest moments.',
    'We invite you to honor her memory with the same kindness and softness she brought into the world. Her spirit remains a guiding light, teaching us to cherish every breath and every embrace.'
  ],
  imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJIH9OnhalJrcwOaPJsT_hHTtSW9DIu9gjcIDj95Bo2xefUN0d81PmauL7kY2LX6lU_h9dwm2VIaa_LZXMgAFkVrUaNaxbGOhwQ6L0wD1JFkRkAHo72y7anXqnzihGaPzsoaGqt3Wfa1YxduNC8je2iZSuGuy8iZqyI7fGUP_l-r7ylKDnqbL8Ez20lRnS_ol62UWHgdzXCmQ1Il2ANDYbi5912nHTZ8z0-7NKLx5Dyz1euVUxhYhEf14q5mFiiJVuZ573xDvjQ43b',
  service1Title: 'Memorial Service',
  service1Date: 'November 12, 2023 at 11:00 AM',
  service1Location: 'St. Jude’s Chapel, Rosewood',
  service2Title: 'Butterfly Release',
  service2Date: 'Immediately following the service',
  service2Location: 'The Memorial Garden',
  donationText: 'In lieu of flowers, the family requests donations to The Children’s Foundation in Evelyn\'s honor.'
};

export default function App() {
  const [selectedTemplate, setSelectedTemplate] = useState('ethereal');
  const [data, setData] = useState<ObituaryData>(defaultData);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleBiographyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setData(prev => ({ ...prev, biography: e.target.value.split('\n\n') }));
  };

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'ethereal': return <EtherealTemplate data={data} />;
      case 'classic': return <ClassicTemplate data={data} />;
      case 'whimsical': return <WhimsicalTemplate data={data} />;
      case 'nature': return <NatureTemplate data={data} />;
      default: return <EtherealTemplate data={data} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 font-sans">
      {/* Sidebar Form */}
      <div className="w-1/3 min-w-[350px] max-w-[500px] bg-white border-r border-gray-200 flex flex-col h-full overflow-y-auto shadow-lg z-10">
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white/90 backdrop-blur-sm z-20">
          <h1 className="text-2xl font-semibold text-gray-800">Obituary Builder</h1>
          <p className="text-sm text-gray-500 mt-1">Select a template and fill in the details.</p>
        </div>
        
        <div className="p-6 space-y-8">
          {/* Template Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Template Style</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'ethereal', name: 'Ethereal & Soft' },
                { id: 'classic', name: 'Classic & Timeless' },
                { id: 'whimsical', name: 'Whimsical & Bright' },
                { id: 'nature', name: 'Nature-Inspired' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTemplate(t.id)}
                  className={`px-4 py-3 text-sm rounded-lg border transition-all ${selectedTemplate === t.id ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'}`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Personal Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" name="name" value={data.name} onChange={handleInputChange} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dates</label>
                <input type="text" name="dates" value={data.dates} onChange={handleInputChange} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quote</label>
                <input type="text" name="quote" value={data.quote} onChange={handleInputChange} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input type="text" name="imageUrl" value={data.imageUrl} onChange={handleInputChange} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Biography (Double newline for paragraphs)</label>
                <textarea name="biography" value={data.biography.join('\n\n')} onChange={handleBiographyChange} rows={6} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Service 1</h2>
            <div className="space-y-4">
              <input type="text" name="service1Title" value={data.service1Title} onChange={handleInputChange} placeholder="Title" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              <input type="text" name="service1Date" value={data.service1Date} onChange={handleInputChange} placeholder="Date & Time" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              <input type="text" name="service1Location" value={data.service1Location} onChange={handleInputChange} placeholder="Location" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Service 2</h2>
            <div className="space-y-4">
              <input type="text" name="service2Title" value={data.service2Title} onChange={handleInputChange} placeholder="Title" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              <input type="text" name="service2Date" value={data.service2Date} onChange={handleInputChange} placeholder="Date & Time" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
              <input type="text" name="service2Location" value={data.service2Location} onChange={handleInputChange} placeholder="Location" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 pb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Donations / Footer</h2>
            <textarea name="donationText" value={data.donationText} onChange={handleInputChange} rows={3} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border" />
          </div>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 h-full overflow-y-auto bg-gray-900 shadow-inner relative">
        <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm z-50 pointer-events-none">
          Live Preview
        </div>
        <div className="min-h-full w-full">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
}
