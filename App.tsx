
import React, { useState, useCallback } from 'react';
import InputForm from './components/InputForm';
import PreviewCard from './components/PreviewCard';
import { NoticeData, INITIAL_DATA } from './types';
import { Share2, Copy, Sparkles, RefreshCw, Download, Image as ImageIcon } from 'lucide-react';
import { generateCondolenceMessage } from './services/geminiService';
import html2canvas from 'html2canvas';

function App() {
  const [data, setData] = useState<NoticeData>(INITIAL_DATA);
  const [aiMessage, setAiMessage] = useState<string>("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const handleInputChange = useCallback((field: keyof NoticeData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  }, []);

  const generateTextForWhatsapp = () => {
    return `*અવસાન નોંધ - સ્મશાનયાત્રા*

*અવસાન તારીખ -* ${data.deathDate}
*નામ -* ${data.name}
*ઉમર -* ${data.age}
*મૂળ ગામ -* ${data.nativeVillage}
*હાલે -* ${data.currentResidence}
*સરનામું -* ${data.address}

*પારિવારિક માહિતી-*
${data.familyDetails}

===================

*સદ્દગતની સ્મશાનયાત્રા :-* ${data.funeralDetails}

*શ્રી ક્ચ્છ ગુર્જર ક્ષત્રિય સમાજ - માધાપર*
🙏ૐ શાંતિ શાંતિ શાંતિ🙏

${aiMessage ? `_${aiMessage}_` : ''}`;
  };

  const handleCopyText = () => {
    const text = generateTextForWhatsapp();
    navigator.clipboard.writeText(text);
    alert('લખાણ કોપી થઈ ગયું છે. હવે તમે WhatsApp માં પેસ્ટ કરી શકો છો.');
  };

  const handleShareWhatsappText = () => {
    const text = generateTextForWhatsapp();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const generateImageBlob = async (): Promise<Blob | null> => {
    const element = document.getElementById('preview-card');
    if (!element) return null;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#fffdf8' // Match the card background
      });
      return new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
    } catch (error) {
      console.error('Error generating image blob:', error);
      return null;
    }
  };

  const handleDownloadImage = async () => {
    setIsGeneratingImage(true);
    const blob = await generateImageBlob();
    if (blob) {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Avsan-Nondh-${data.name || 'Card'}.jpg`;
      link.click();
      URL.revokeObjectURL(url);
    } else {
      alert('ફોટો ડાઉનલોડ કરવામાં ભૂલ આવી છે.');
    }
    setIsGeneratingImage(false);
  };

  const handleShareImage = async () => {
    if (!navigator.share) {
      alert('તમારા બ્રાઉઝરમાં ડાયરેક્ટ શેરિંગ ઉપલબ્ધ નથી. કૃપા કરીને "Download Photo" નો ઉપયોગ કરો.');
      return;
    }

    setIsGeneratingImage(true);
    const blob = await generateImageBlob();
    if (blob) {
        const file = new File([blob], `Avsan-Nondh.jpg`, { type: 'image/jpeg' });
        try {
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    files: [file],
                    title: 'અવસાન નોંધ',
                    text: generateTextForWhatsapp()
                });
            } else {
                throw new Error("Sharing files not supported");
            }
        } catch (error) {
            console.error("Error sharing:", error);
            alert('શેરિંગમાં સમસ્યા આવી. કૃપા કરીને ફોટો ડાઉનલોડ કરો.');
        }
    }
    setIsGeneratingImage(false);
  };

  const handleGenerateAiMessage = async () => {
    if (!data.name) {
      alert("કૃપા કરીને પહેલા નામ દાખલ કરો.");
      return;
    }
    setIsLoadingAi(true);
    const msg = await generateCondolenceMessage(data);
    setAiMessage(msg);
    setIsLoadingAi(false);
  };

  return (
    <div className="min-h-screen pb-10">
      {/* Navbar */}
      <nav className="bg-[#3c2f2f] text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl md:text-2xl font-bold">Avsan Nondh Generator</h1>
          </div>
          <div className="text-xs md:text-sm text-gray-300">
            Samaj Seva Tool
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
        {/* Left Column: Form */}
        <div className="space-y-6">
          <InputForm data={data} onChange={handleInputChange} />
          
          {/* AI Feature Box */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-xl border border-indigo-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-indigo-900 flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-indigo-600" />
                AI શ્રદ્ધાંજલિ સંદેશ (AI Message)
              </h3>
              <button 
                onClick={handleGenerateAiMessage}
                disabled={isLoadingAi}
                className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full hover:bg-indigo-700 disabled:opacity-50 transition flex items-center"
              >
                {isLoadingAi ? <RefreshCw className="w-3 h-3 animate-spin mr-1" /> : null}
                {aiMessage ? 'ફરી બનાવો' : 'સંદેશ બનાવો'}
              </button>
            </div>
            {aiMessage && (
              <p className="text-sm text-indigo-800 italic bg-white p-2 rounded border border-indigo-100">
                "{aiMessage}"
              </p>
            )}
            <p className="text-xs text-indigo-400 mt-2">
              Gemini AI દ્વારા ઓટોમેટિક શોક સંદેશ જનરેટ કરવા માટે ક્લિક કરો.
            </p>
          </div>
        </div>

        {/* Right Column: Preview & Actions */}
        <div className="lg:sticky lg:top-24 h-fit space-y-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <h2 className="font-bold text-gray-700 mb-3 flex items-center">
                <Share2 className="w-4 h-4 mr-2" />
                શેર કરવા માટે (Actions)
            </h2>
            
            <div className="grid grid-cols-2 gap-3 mb-3">
                 <button 
                    onClick={handleShareImage}
                    disabled={isGeneratingImage}
                    className="flex flex-col items-center justify-center p-3 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition disabled:opacity-50"
                  >
                    {isGeneratingImage ? <RefreshCw className="w-5 h-5 mb-1 animate-spin" /> : <Share2 className="w-5 h-5 mb-1" />}
                    <span className="text-xs font-semibold">Share Card</span>
                  </button>
                  <button 
                    onClick={handleDownloadImage}
                    disabled={isGeneratingImage}
                    className="flex flex-col items-center justify-center p-3 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition disabled:opacity-50"
                  >
                    {isGeneratingImage ? <RefreshCw className="w-5 h-5 mb-1 animate-spin" /> : <Download className="w-5 h-5 mb-1" />}
                    <span className="text-xs font-semibold">Download Photo</span>
                  </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <button 
                    onClick={handleCopyText}
                    className="flex items-center justify-center px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-sm font-medium transition"
                >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Text
                </button>
                <button 
                    onClick={handleShareWhatsappText}
                    className="flex items-center justify-center px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition"
                >
                    <Share2 className="w-4 h-4 mr-2" />
                    WhatsApp Text
                </button>
            </div>
          </div>

          <PreviewCard data={data} />
          
          <div className="text-center text-xs text-gray-500">
             <p>નોંધ: જો "Share Card" બટન કામ ન કરે, તો "Download Photo" કરો અને પછી WhatsApp માં ગેલેરીમાંથી મોકલો.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
