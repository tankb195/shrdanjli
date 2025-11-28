
import React from 'react';
import { NoticeData } from '../types';

interface PreviewCardProps {
  data: NoticeData;
}

const Agarbatti = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 30 150" className={className} style={{ filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.3))' }}>
    <line x1="15" y1="150" x2="15" y2="50" stroke="#5C4033" strokeWidth="3" />
    <circle cx="15" cy="50" r="4" fill="#FF4500" className="animate-pulse" />
    <path d="M15 45 Q 10 35 15 25 T 15 5" stroke="rgba(200,200,200,0.8)" strokeWidth="2" fill="none" />
    <path d="M15 40 Q 20 30 15 20 T 15 0" stroke="rgba(200,200,200,0.6)" strokeWidth="2" fill="none" />
  </svg>
);

const PreviewCard: React.FC<PreviewCardProps> = ({ data }) => {
  return (
    <div id="preview-card" className="bg-[#fffdf8] border-4 border-gray-900 p-6 max-w-md mx-auto shadow-2xl rounded-sm relative overflow-hidden">
        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-black opacity-20"></div>
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-black opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-black opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-black opacity-20"></div>

      {/* Header */}
      <div className="text-center mb-6 relative z-10">
        <h1 className="text-2xl font-bold text-gray-900 border-b-2 border-gray-900 pb-2 inline-block">
          અવસાન નોંધ - સ્મશાનયાત્રા
        </h1>
      </div>

      {/* Photo Section with Decorations */}
      <div className="flex justify-center items-end mb-6 relative h-48">
        
        {/* Left Agarbatti (2 sticks) */}
        <div className="absolute left-6 bottom-0 flex space-x-[-10px] z-20 origin-bottom transform -rotate-6">
             <Agarbatti className="h-32 w-8" />
             <Agarbatti className="h-28 w-8 translate-y-2" />
        </div>

        {/* Photo Container */}
        <div className="relative w-40 h-48 border-4 border-gray-400 bg-gray-100 rounded-lg shadow-lg z-10 overflow-visible">
          {data.photo ? (
            <img src={data.photo} alt="Deceased" className="w-full h-full object-cover rounded-sm" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
                <span className="text-gray-400 text-xs">ફોટો</span>
            </div>
          )}
        </div>

        {/* Right Agarbatti (2 sticks) */}
        <div className="absolute right-6 bottom-0 flex space-x-[-10px] z-20 origin-bottom transform rotate-6 scale-x-[-1]">
             <Agarbatti className="h-32 w-8" />
             <Agarbatti className="h-28 w-8 translate-y-2" />
        </div>
      </div>

      {/* Details List */}
      <div className="space-y-2 text-gray-900 text-sm leading-relaxed font-medium relative z-10 bg-[#fffdf8]/80">
        <div className="flex">
          <span className="font-bold w-32 shrink-0 text-black">અવસાન તારીખ :</span>
          <span>{data.deathDate || '---'}</span>
        </div>
        <div className="flex">
          <span className="font-bold w-32 shrink-0 text-black">નામ :</span>
          <span className="font-bold text-lg">{data.name || '---'}</span>
        </div>
        <div className="flex">
          <span className="font-bold w-32 shrink-0 text-black">ઉમર :</span>
          <span>{data.age || '---'}</span>
        </div>
        <div className="flex">
          <span className="font-bold w-32 shrink-0 text-black">મૂળ ગામ :</span>
          <span>{data.nativeVillage || '---'}</span>
        </div>
        <div className="flex">
          <span className="font-bold w-32 shrink-0 text-black">હાલે :</span>
          <span>{data.currentResidence || '---'}</span>
        </div>
        <div className="flex">
          <span className="font-bold w-32 shrink-0 text-black">સરનામું :</span>
          <span>{data.address || '---'}</span>
        </div>
      </div>

      <div className="my-3 border-t-2 border-dashed border-gray-400 relative z-10"></div>

      {/* Family Details */}
      <div className="mb-3 relative z-10">
        <h3 className="font-bold text-black mb-1 underline">પારિવારિક માહિતી</h3>
        <p className="text-sm text-gray-900 whitespace-pre-wrap font-medium">
          {data.familyDetails || '---'}
        </p>
      </div>

      <div className="my-3 border-t-2 border-gray-800 relative z-10"></div>

      {/* Funeral Details */}
      <div className="space-y-2 text-sm text-gray-900 relative z-10">
        <div className="flex">
          <span className="font-bold w-40 shrink-0 text-black">સદ્દગતની સ્મશાનયાત્રા :</span>
          <span>{data.funeralDetails || '---'}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center space-y-1 relative z-10 bg-gray-50 p-2 rounded-lg border border-gray-200">
        <h2 className="text-lg font-bold text-black">શ્રી ક્ચ્છ ગુર્જર ક્ષત્રિય સમાજ - માધાપર</h2>
        <div className="text-xl font-bold text-gray-800 tracking-widest">
          🙏ૐ શાંતિ શાંતિ શાંતિ🙏
        </div>
      </div>
    </div>
  );
};

export default PreviewCard;
