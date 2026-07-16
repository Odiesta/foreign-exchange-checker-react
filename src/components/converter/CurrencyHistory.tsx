import React from "react";

export default function CurrencyHistory() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-[auto_auto_auto_auto] mt-4 gap-2.5 md:w-fit">
      <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
        <p className="uppercase text-preset-4 text-neutral-100">Open</p>
        <p className="text-preset-2 text-neutral-50">0.8516</p>
      </div>
      <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
        <p className="uppercase text-preset-4 text-neutral-100">Last</p>
        <p className="text-preset-2 text-neutral-50">0.8530</p>
      </div>
      <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
        <p className="uppercase text-preset-4 text-neutral-100">Change</p>
        <p className="text-preset-2 text-green-500">+0.0014</p>
      </div>
      <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
        <p className="uppercase text-preset-4 text-neutral-100">% Change</p>
        <p className="text-preset-2 text-green-500">▲ +0.16%</p>
      </div>
    </div>
  );
}
