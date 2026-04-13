'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Cpu, HardDrive, Zap } from 'lucide-react';

export function Sidebar({ systemInfo, onSystemInfoChange }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [localInfo, setLocalInfo] = useState(
    systemInfo || {
      cpu: '',
      gpu: '',
      ram: '',
      motherboard: '',
      powerSupply: '',
    }
  );

  const handleInputChange = (field, value) => {
    const newInfo = { ...localInfo, [field]: value };
    setLocalInfo(newInfo);
    onSystemInfoChange(newInfo);
  };

  return (
    <div className="h-full flex flex-col bg-slate-800 border-r border-slate-700">
      {/* Header */}
      <div
        className="flex items-center justify-between p-4 border-b border-slate-700 cursor-pointer hover:bg-slate-700 transition"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <Zap size={20} className="text-blue-400" />
          <h2 className="font-bold text-white">System Info</h2>
        </div>
        {isExpanded ? (
          <ChevronUp size={20} />
        ) : (
          <ChevronDown size={20} />
        )}
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* CPU */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-slate-300">
              <Cpu size={16} />
              CPU
            </label>
            <input
              type="text"
              value={localInfo.cpu}
              onChange={(e) => handleInputChange('cpu', e.target.value)}
              placeholder="e.g., Intel i9-13900K"
              className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:border-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* GPU */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-slate-300">
              <HardDrive size={16} />
              GPU
            </label>
            <input
              type="text"
              value={localInfo.gpu}
              onChange={(e) => handleInputChange('gpu', e.target.value)}
              placeholder="e.g., RTX 4090"
              className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:border-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* RAM */}
          <div>
            <label className="text-sm font-semibold mb-2 text-slate-300 block">
              RAM
            </label>
            <input
              type="text"
              value={localInfo.ram}
              onChange={(e) => handleInputChange('ram', e.target.value)}
              placeholder="e.g., 64GB DDR5"
              className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:border-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Motherboard */}
          <div>
            <label className="text-sm font-semibold mb-2 text-slate-300 block">
              Motherboard
            </label>
            <input
              type="text"
              value={localInfo.motherboard}
              onChange={(e) =>
                handleInputChange('motherboard', e.target.value)
              }
              placeholder="e.g., MSI Z790 Godlike"
              className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:border-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Power Supply */}
          <div>
            <label className="text-sm font-semibold mb-2 text-slate-300 block">
              Power Supply
            </label>
            <input
              type="text"
              value={localInfo.powerSupply}
              onChange={(e) => handleInputChange('powerSupply', e.target.value)}
              placeholder="e.g., 1200W Platinum"
              className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:border-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Info Box */}
          <div className="mt-6 p-3 bg-blue-900 border border-blue-700 rounded">
            <p className="text-xs text-blue-200">
              💡 Informasi sistem membantu OptiRig AI memberikan rekomendasi yang
              lebih akurat dan spesifik untuk hardware Anda.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
