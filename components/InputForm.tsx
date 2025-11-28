
import React, { ChangeEvent, useRef } from 'react';
import { NoticeData } from '../types';
import { Upload, Calendar, User, MapPin, Home, Users, Info } from 'lucide-react';

interface InputFormProps {
  data: NoticeData;
  onChange: (field: keyof NoticeData, value: string) => void;
}

const InputForm: React.FC<InputFormProps> = ({ data, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('photo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">માહિતી ભરો (Fill Details)</h2>

      {/* Photo Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">ફોટો (Photograph)</label>
        <div 
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          {data.photo ? (
            <img src={data.photo} alt="Preview" className="h-32 w-32 object-cover rounded-full mb-2" />
          ) : (
            <Upload className="h-8 w-8 text-gray-400 mb-2" />
          )}
          <span className="text-sm text-gray-500">{data.photo ? 'ફોટો બદલવા માટે ક્લિક કરો' : 'ફોટો અપલોડ કરવા માટે ક્લિક કરો'}</span>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      </div>

      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
            <Calendar className="w-4 h-4 mr-1" /> અવસાન તારીખ
          </label>
          <input
            type="text"
            placeholder="દા.ત. 01-01-2024"
            value={data.deathDate}
            onChange={(e) => onChange('deathDate', e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
            <User className="w-4 h-4 mr-1" /> ઉમર
          </label>
          <input
            type="text"
            placeholder="દા.ત. ૭૫ વર્ષ"
            value={data.age}
            onChange={(e) => onChange('age', e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
          <User className="w-4 h-4 mr-1" /> નામ (Full Name)
        </label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
            <MapPin className="w-4 h-4 mr-1" /> મૂળ ગામ
          </label>
          <input
            type="text"
            value={data.nativeVillage}
            onChange={(e) => onChange('nativeVillage', e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
            <Home className="w-4 h-4 mr-1" /> હાલે (City)
          </label>
          <input
            type="text"
            value={data.currentResidence}
            onChange={(e) => onChange('currentResidence', e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
          <MapPin className="w-4 h-4 mr-1" /> સરનામું (Full Address)
        </label>
        <textarea
          rows={2}
          value={data.address}
          onChange={(e) => onChange('address', e.target.value)}
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
          <Users className="w-4 h-4 mr-1" /> પારિવારિક માહિતી (Family Details)
        </label>
        <textarea
          rows={4}
          placeholder="તમામ પરિવારજનો ના નામ..."
          value={data.familyDetails}
          onChange={(e) => onChange('familyDetails', e.target.value)}
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="border-t pt-4 mt-4">
        <h3 className="text-md font-semibold mb-2 flex items-center"><Info className="w-4 h-4 mr-1" /> સ્મશાનયાત્રા વિગત</h3>
        <div className="space-y-3">
            <div>
            <label className="text-sm font-medium text-gray-700 mb-1">સ્મશાનયાત્રા સમય/વિગત</label>
            <input
                type="text"
                value={data.funeralDetails}
                onChange={(e) => onChange('funeralDetails', e.target.value)}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            </div>
        </div>
      </div>
    </div>
  );
};

export default InputForm;
