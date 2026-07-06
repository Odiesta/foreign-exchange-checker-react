import React from "react";

export default function TabletTabs() {
  return (
    <div className="tablet-tabs flex gap-2 border-b border-b-neutral-600">
      <button className="tablet-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer active:border-b active:border-b-lime-500">
        History
      </button>
      <button className="tablet-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer active:border-b active:border-b-lime-500">
        Compare
      </button>
      <button className="tablet-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer active:border-b active:border-b-lime-500">
        Favorites{" "}
        <span className="tablet-tabs__tab-button-number flex items-center justify-center text-preset-6 bg-lime-800 text-lime-500 rounded-full p-1 w-5 h-5">
          10
        </span>
      </button>
      <button className="tablet-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer active:border-b active:border-b-lime-500">
        Log{" "}
        <span className="tablet-tabs__tab-button-number flex items-center justify-center text-preset-6 bg-lime-800 text-lime-500 rounded-full p-1 w-5 h-5">
          8
        </span>
      </button>
    </div>
  );
}
