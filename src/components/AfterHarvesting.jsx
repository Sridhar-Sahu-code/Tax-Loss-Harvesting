import React from 'react';
import SummaryRow from './SummaryRow';

const AfterHarvesting = ({ 
  postStcgLosses = 2343, 
  postLtcgLosses = 3650, 
  postStcgNet = -987, 
  postLtcgNet = -2450, 
  postTotal = -2353, 
  savings = 862 
}) => {
  
  // Helper to format currency exactly like the image: "- $ 1,234" or "$ 1,234"
  const formatCurrency = (val) => {
    const isNegative = val < 0;
    const absVal = Math.abs(val).toLocaleString();
    return isNegative ? `- $ ${absVal}` : `$ ${absVal}`;
  };

  return (
    <div className="bg-[#1e60c9] rounded-md p-6 shadow-2xl min-h-[250px] flex flex-col justify-between font-sans text-white">
      <div>
        <h2 className="text-xl font-bold mb-2">After Harvesting</h2>
        
        {/* Column Headers */}
        <div className="flex justify-between mb-4">
          <div className="w-1/3"></div>
          <div className="flex w-2/3 justify-between text-white font-medium">
            <span className="w-1/2 text-right">Short-term</span>
            <span className="w-1/2 text-right">Long-term</span>
          </div>
        </div>

        <div className="space-y-4 text-amber-50">
          <SummaryRow 
            label="Profits" 
            st="$ 1,540" 
            lt="$ 1,200" 
          />
          <SummaryRow 
            label="Losses" 
            st={formatCurrency(-postStcgLosses)} 
            lt={formatCurrency(-postLtcgLosses)} 
          />
          
          <div className="pt-2 border-t border-blue-400/30 mt-4">
            <SummaryRow 
              label="Net Capital Gains" 
              st={formatCurrency(postStcgNet)} 
              lt={formatCurrency(postLtcgNet)} 
              highlight 
            />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-blue-100 text-lg font-medium">Effective Capital Gains:</span>
          <span className="text-4xl font-bold tracking-tight">
            {formatCurrency(postTotal)}
          </span>
        </div>
        
        <div className="bg-white/10 border border-white/10 p-3 rounded-md flex items-center gap-2 text-sm">
          <span>🎉</span> 
          <span>You are going to save upto <strong>$ {savings.toLocaleString()}</strong></span>
        </div>
      </div>
    </div>
  );
};

export default AfterHarvesting;