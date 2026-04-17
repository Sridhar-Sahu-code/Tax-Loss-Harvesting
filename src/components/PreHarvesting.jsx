import React from 'react';

// Reusable row component for the table
const SummaryRow = ({ label, st, lt, highlight = false }) => (
  <div className={`flex items-center justify-between py-2 ${highlight ? 'font-bold text-white' : 'text-gray-300'}`}>
    <span className="w-1/3 text-sm md:text-base">{label}</span>
    <div className="flex w-2/3 justify-between">
      <span className="w-1/2 text-right text-sm md:text-base">{st}</span>
      <span className="w-1/2 text-right text-sm md:text-base">{lt}</span>
    </div>
  </div>
);

const PreHarvesting = ({ stcgNet = 787, ltcgNet = 550 }) => {
  // Logic: Calculate the total realized gains by summing Short-term and Long-term net gains
  const totalRealisedGains = stcgNet + ltcgNet;

  return (
    <div className="bg-[#0b101b] border border-gray-800 rounded-xl p-6 md:p-8 min-h-[350px] flex flex-col justify-between text-white shadow-xl">
      <div>
        <h2 className="text-xl font-bold mb-6">Pre Harvesting</h2>
        
        {/* Column Headers */}
        <div className="flex justify-between mb-4 border-b border-gray-800 pb-2">
          <div className="w-1/3"></div>
          <div className="flex w-2/3 justify-between text-white-500">
            <span className="w-1/2 text-right">Short-term</span>
            <span className="w-1/2 text-right">Long-term</span>
          </div>
        </div>

        {/* Data Rows - Note: These could also be props if needed */}
        <SummaryRow label="Profits" st="$ 1,540" lt="$ 1,200" />
        <SummaryRow label="Losses" st="- $ 743" lt="- $ 650" />
        
        <div className="pt-2 border-t border-gray-800 mt-2">
          <SummaryRow 
            label="Net Capital Gains" 
            st={`$ ${stcgNet.toLocaleString()}`} 
            lt={`$ ${ltcgNet.toLocaleString()}`} 
            highlight 
          />
        </div>
      </div>

      {/* Footer Section: Now dynamic */}
      <div className="mt-8 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4">
        <span className="text-gray-400 text-base md:text-lg font-medium">Realised Capital Gains:</span>
        <span className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          $ {totalRealisedGains.toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default PreHarvesting;