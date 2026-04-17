import React from 'react';
import { Info, ChevronDown } from 'lucide-react';

const Disclaimer = ({ isOpen, onToggle }) => (
  <div className="bg-[#0c203c] border border-[#4971b1] rounded-md mb-6 overflow-hidden w-full">
    <button className="w-full flex items-center justify-between p-3" onClick={onToggle}>
      <div className="flex items-center gap-2">
        <Info size={18} className="text-blue-400" />
        <span className="text-sm font-bold text-gray-200 ">
          Important Notes & Disclaimers
        </span>
      </div>
      <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    {isOpen && (
      <div className="px-12 pb-6 text-sm text-gray-400 space-y-2 border-t border-gray-800/50 pt-4">
        <p>• Tax-loss harvesting is currently not allowed under Indian tax regulations.</p>
        <p>• Tax harvesting does not apply to derivatives or futures.</p>
      </div>
    )}
  </div>
);

export default Disclaimer;