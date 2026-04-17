import React, { useState, useMemo } from "react";
import Navbar from "./components/Navbar.jsx";
import Disclaimer from "./components/Disclaimer.jsx";
import PreHarvesting from "./components/PreHarvesting.jsx";
import AfterHarvesting from "./components/AfterHarvesting.jsx";
import HoldingsTable from "./components/HoldingsTable.jsx";

const initialHoldings = [
  {
    id: 1,
    coin: "BTC",
    coinName: "Bitcoin",
    logo: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png",
    currentPrice: 86737.56,
    totalHolding: 0.63776,
    averageBuyPrice: 85320.15,
    stcg: { balance: 0.338, gain: -1200 },
    ltcg: { balance: 0.3, gain: 2400 },
  },
  {
    id: 2,
    coin: "ETH",
    coinName: "Ethereum",
    logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png",
    currentPrice: 1642.55,
    totalHolding: 5.6736,
    averageBuyPrice: 1620.15,
    stcg: { balance: 2.332, gain: 55320.15 },
    ltcg: { balance: 3.245, gain: -8239.26 },
  },
  {
    id: 3,
    coin: "USDT",
    coinName: "Tether",
    logo: "https://coin-images.coingecko.com/coins/images/325/large/tether.png",
    currentPrice: 1.15,
    totalHolding: 3096.54,
    averageBuyPrice: 1.15,
    stcg: { balance: 2011.23, gain: -1200 },
    ltcg: { balance: 902.47, gain: -2400 },
  },
  {
    id: 4,
    coin: "MATIC",
    coinName: "Polygon",
    logo: "https://coin-images.coingecko.com/coins/images/4713/large/polygon.png",
    currentPrice: 2.11,
    totalHolding: 2210,
    averageBuyPrice: 2.31,
    stcg: { balance: 802, gain: -1200 },
    ltcg: { balance: 1402, gain: 2400 },
  },
  {
    id: 5,
    coin: "BTC",
    coinName: "Bitcoin",
    logo: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png",
    currentPrice: 86737.56,
    totalHolding: 0.63776,
    averageBuyPrice: 85320.15,
    stcg: { balance: 0.338, gain: -1200 },
    ltcg: { balance: 0.3, gain: 2400 },
  },
  {
    id: 6,
    coin: "ETH",
    coinName: "Ethereum",
    logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png",
    currentPrice: 1642.55,
    totalHolding: 5.6736,
    averageBuyPrice: 1620.15,
    stcg: { balance: 2.332, gain: -1600 },
    ltcg: { balance: 3.245, gain: -3000 },
  },
];

const mockGains = {
  stcg: { profits: 1540.0, losses: 743.0 },
  ltcg: { profits: 1200.0, losses: 650.0 },
};

const App = () => {
  const [selectedIds, setSelectedIds] = useState(new Set([]));
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [isViewAll, setIsViewAll] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const handleToggle = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAll = (shouldSelectAll) => {
    if (shouldSelectAll) {
      // initialHoldings is your full array of coins
      const allIds = initialHoldings.map((h) => h.id);
      setSelectedIds(new Set(allIds));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const results = useMemo(() => {
    const preStcgNet = mockGains.stcg.profits - mockGains.stcg.losses;
    const preLtcgNet = mockGains.ltcg.profits - mockGains.ltcg.losses;
    const preTotal = preStcgNet + preLtcgNet;
    const preTax = Math.max(0, preTotal * 0.3);

    let extraStcgLoss = 0;
    let extraLtcgLoss = 0;

    selectedIds.forEach((id) => {
      const asset = initialHoldings.find((h) => h.id === id);
      if (asset.stcg.gain < 0) extraStcgLoss += Math.abs(asset.stcg.gain);
      if (asset.ltcg.gain < 0) extraLtcgLoss += Math.abs(asset.ltcg.gain);
    });

    const postStcgLosses = mockGains.stcg.losses + extraStcgLoss;
    const postLtcgLosses = mockGains.ltcg.losses + extraLtcgLoss;
    const postStcgNet = mockGains.stcg.profits - postStcgLosses;
    const postLtcgNet = mockGains.ltcg.profits - postLtcgLosses;
    const postTotal = postStcgNet + postLtcgNet;
    const postTax = Math.max(0, postTotal * 0.3);

    return {
      preStcgNet,
      preLtcgNet,
      postStcgNet,
      postLtcgNet,
      postTotal,
      postStcgLosses,
      postLtcgLosses,
      savings: Math.floor(preTax - postTax),
    };
  }, [selectedIds]);

  const sortedHoldings = useMemo(() => {
    let items = [...initialHoldings];
    if (sortConfig.key) {
      items.sort((a, b) => {
        let aVal = sortConfig.key === "stcg" ? a.stcg.gain : a.ltcg.gain;
        let bVal = sortConfig.key === "stcg" ? b.stcg.gain : b.ltcg.gain;
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      });
    }
    return isViewAll ? items : items.slice(0, 4);
  }, [sortConfig, isViewAll]);

  return (
    <div className="min-h-screen bg-[#010912] text-white font-sans text-base pb-10">
      <Navbar />

      <div className="max-w-[1400px] mx-auto px-2 py-6">
        <div className="flex items-center gap-4 mb-4">
          <h1 className="text-2xl font-bold">Tax Harvesting</h1>

          {/* Wrap the button and tooltip in a relative container with 'group' */}
          <div className="relative group flex items-center">
            <button className="text-[#5d87ff] text-xs underline decoration-dotted underline-offset-4">
              How it works?
            </button>

            {/* The Tooltip/Text Box */}
            <div className="absolute left-0 top-full mt-2 w-48 p-2 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <p className="text-xs text-gray-600">
                Tax harvesting allows you to offset capital gains with losses to
                reduce your overall tax liability.
              </p>
            </div>
          </div>
        </div>
        <Disclaimer
          isOpen={showDisclaimer}
          onToggle={() => setShowDisclaimer(!showDisclaimer)}
        />

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <PreHarvesting
            stcgNet={results.preStcgNet}
            ltcgNet={results.preLtcgNet}
          />
          <AfterHarvesting {...results} />
        </div>

        <HoldingsTable
          holdings={sortedHoldings}
          selectedIds={selectedIds}
          onToggle={handleToggle}
          onSort={handleSort}
          isViewAll={isViewAll}
          onViewAllToggle={() => setIsViewAll(!isViewAll)}
        />
      </div>
    </div>
  );
};

export default App;
