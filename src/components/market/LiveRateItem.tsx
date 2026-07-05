import React from "react";

export default function LiveRateItem() {
  return (
    <div className="shrink-0 grid grid-cols-3 py-3 px-5 gap-2.5 border-r border-neutral-500 overflow-hidden bg-neutral-700">
      <p className="text-preset-5 text-neutral-200">EUR/GBP</p>
      <p className=" text-preset-5-medium text-neutral-50">0.8595</p>
      <p className="text-preset-5 text-red-500">▼ 0.67%</p>
    </div>
  );
}
