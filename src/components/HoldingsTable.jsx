import React from 'react';
import { Check } from 'lucide-react';

const Checkbox = ({ checked, onClick }) => (
  <div 
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    // Added touch-friendly sizing for mobile
    className={`w-5 h-5 md:w-[18px] md:h-[18px] rounded-[3px] border flex items-center justify-center transition-all cursor-pointer flex-shrink-0
      ${checked ? 'bg-[#3b82f6] border-[#3b82f6]' : 'border-gray-500 bg-transparent hover:border-gray-400'}`}
  >
    {checked && <Check size={14} strokeWidth={4} className="text-white" />}
  </div>
);

const HoldingsTable = ({ holdings, selectedIds, onToggle, onSort, isViewAll, onViewAllToggle, onSelectAll }) => {
  const isAllSelected = holdings.length > 0 && holdings.every(h => selectedIds.has(h.id));

  return (
    // 'w-full' and 'max-w-full' ensure it doesn't push the screen width out
    <div className="bg-[#0f121d] text-white w-full font-sans border border-gray-800 rounded-lg overflow-hidden">
      <div className="p-3 md:p-6">
        <h3 className="text-lg md:text-xl font-medium mb-4 md:mb-6">Holdings</h3>

        {/* 'overflow-x-auto' is the secret for mobile responsiveness. 
            It allows the table to scroll sideways on phones without breaking the page layout. 
        */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          <table className="w-full border-collapse min-w-[800px]"> 
            {/* 'min-w-[800px]' ensures the table columns don't squish too much on mobile */}
            <thead>
              <tr className="text-gray-300 text-[12px] md:text-[14px] border-b border-gray-800">
                <th className="pb-4 w-10 md:w-12 text-center">
                  <Checkbox 
                    checked={isAllSelected} 
                    onClick={() => onSelectAll(!isAllSelected)} 
                  />
                </th>
                <th className="pb-4 text-left font-medium">Asset</th>
                <th className="pb-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="font-medium">Holdings</span>
                    <span className="text-[9px] md:text-[10px] text-gray-500 font-normal whitespace-nowrap">Current Market Rate</span>
                  </div>
                </th>
                <th className="pb-4 text-left font-medium whitespace-nowrap">Total Current Value</th>
                <th className="pb-4 text-left font-medium cursor-pointer whitespace-nowrap" onClick={() => onSort('stcg')}>
                  Short-term
                </th>
                <th className="pb-4 text-left font-medium cursor-pointer whitespace-nowrap" onClick={() => onSort('ltcg')}>
                  Long-Term
                </th>
                <th className="pb-4 text-right font-medium whitespace-nowrap">Amount to Sell</th>
              </tr>
            </thead>

            <tbody className="text-[13px] md:text-[15px]">
              {holdings.map((asset) => {
                const isSelected = selectedIds.has(asset.id);
                const totalVal = asset.totalHolding * asset.currentPrice;

                return (
                  <tr
                    key={asset.id}
                    className={`border-b border-gray-800/50 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#1e293b]' : 'hover:bg-white/5'
                    }`}
                    onClick={() => onToggle(asset.id)}
                  >
                    <td className="py-3 md:py-4 text-center">
                      <Checkbox 
                        checked={isSelected} 
                        onClick={() => onToggle(asset.id)} 
                      />
                    </td>

                    <td className="py-3 md:py-4">
                      <div className="flex items-center gap-2 md:gap-3">
                        <img src={asset.logo} className="w-7 h-7 md:w-8 md:h-8 rounded-full flex-shrink-0" alt={asset.coin} />
                        <div className="min-w-0">
                          <div className="font-medium text-white truncate">{asset.coinName}</div>
                          <div className="text-[10px] md:text-[12px] text-gray-400 uppercase leading-none">{asset.coin}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 md:py-4 text-center">
                      <div className="font-medium whitespace-nowrap">{asset.totalHolding} {asset.coin}</div>
                      <div className="text-[10px] md:text-[12px] text-gray-400 whitespace-nowrap">
                        $ {asset.currentPrice.toLocaleString()}/{asset.coin}
                      </div>
                    </td>

                    <td className="py-3 md:py-4 font-medium whitespace-nowrap">
                      $ {totalVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>

                    <td className="py-3 md:py-4">
                      <div className={`font-medium whitespace-nowrap ${asset.stcg.gain >= 0 ? 'text-[#4ade80]' : 'text-[#f87171]'}`}>
                        {asset.stcg.gain >= 0 ? '+' : ''}${asset.stcg.gain.toLocaleString()}
                      </div>
                      <div className="text-[10px] md:text-[12px] text-gray-400 whitespace-nowrap">{asset.stcg.balance} {asset.coin}</div>
                    </td>

                    <td className="py-3 md:py-4">
                      <div className={`font-medium whitespace-nowrap ${asset.ltcg.gain >= 0 ? 'text-[#4ade80]' : 'text-[#f87171]'}`}>
                        {asset.ltcg.gain >= 0 ? '+' : ''}${asset.ltcg.gain.toLocaleString()}
                      </div>
                      <div className="text-[10px] md:text-[12px] text-gray-400 whitespace-nowrap">{asset.ltcg.balance} {asset.coin}</div>
                    </td>

                    <td className="py-3 md:py-4 text-right text-gray-300 font-mono text-[11px] md:text-[13px] whitespace-nowrap">
                      {isSelected ? `${asset.totalHolding} ${asset.coin}` : '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex justify-start mt-4">
          <button
            className="text-[#3b82f6] text-sm font-medium hover:underline py-2"
            onClick={(e) => {
              e.stopPropagation();
              onViewAllToggle();
            }}
          >
            {isViewAll ? 'View less' : 'View all'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HoldingsTable;