import React from "react";
import LiveRateItem from "./LiveRateItem";

export default function LiveRatesList() {
  return (
    <div className="flex marquee-track">
      <LiveRateItem
        currencyFrom={`EUR`}
        currencyTo={`GBP`}
        value={0.8595}
        percentage={-0.67}
      />
      <LiveRateItem
        currencyFrom={`USD`}
        currencyTo={`JPY`}
        value={157.91}
        percentage={0.04}
      />
      <LiveRateItem
        currencyFrom={`CNY`}
        currencyTo={`IDR`}
        value={2663.93}
        percentage={-0.38}
      />
      <LiveRateItem
        currencyFrom={`EUR`}
        currencyTo={`CHF`}
        value={0.93}
        percentage={0.02}
      />
      <LiveRateItem
        currencyFrom={`SGD`}
        currencyTo={`IDR`}
        value={13973.57}
        percentage={-0.42}
      />
    </div>
  );
}
