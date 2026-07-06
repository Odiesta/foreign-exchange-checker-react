import React from "react";

export default function LiveRates() {
  return (
    <div className="live-rates flex py-3 px-5 gap-2.5 border-r border-r-neutral-500">
      <p className="live-rates__currency-pairs text-preset-5 text-neutral-200">
        EUR/GBP
      </p>
      <p className="live-rates__exchange-rate text-preset-5-medium text-neutral-50">
        0.8595
      </p>
      <p className="live-rates__exchange-rate-change text-preset-5 text-red-500">
        ▼ 0.67%
      </p>
    </div>
  );
}
