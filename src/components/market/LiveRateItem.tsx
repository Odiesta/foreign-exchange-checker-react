import React from "react";

interface LiveRateItem {
  currencyFrom: string;
  currencyTo: string;
  value: number;
  percentage: number;
}

export default function LiveRateItem({
  currencyFrom,
  currencyTo,
  value,
  percentage,
}: LiveRateItem) {
  return (
    <div className="shrink-0 grid grid-cols-3 py-3 px-5 gap-2.5 border-r border-neutral-500 overflow-hidden bg-neutral-700">
      <p className="text-preset-5 text-neutral-200">{`${currencyFrom}/${currencyTo}`}</p>
      <p className=" text-preset-5-medium text-neutral-50">{value}</p>
      <p
        className={`text-preset-5 ${percentage < 0 ? "text-red-500" : "text-green-500"}`}
      >{`${percentage < 0 ? "▼" : "▲"} ${percentage}%`}</p>
    </div>
  );
}
