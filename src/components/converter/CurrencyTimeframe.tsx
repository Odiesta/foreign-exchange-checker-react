import React from "react";

export default function CurrencyTimeframe() {
  return (
    <div className="mt-5 flex rounded-lg bg-neutral-700 w-fit">
      <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
        1d
      </button>
      <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
        1w
      </button>
      <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
        1m
      </button>
      <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
        3m
      </button>
      <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
        1y
      </button>
      <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
        5y
      </button>
    </div>
  );
}
