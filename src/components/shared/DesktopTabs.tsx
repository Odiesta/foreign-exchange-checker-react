import React from "react";

export default function DesktopTabs() {
  return (
    <div className="desktop-tabs flex gap-2 border-b border-b-neutral-600">
      <button className="desktop-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer uppercase">
        History
      </button>
      <button className="desktop-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer uppercase">
        Compare
      </button>
      <button className="desktop-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer uppercase">
        Favorites{" "}
        <span className="desktop-tabs__tab-button-number flex items-center justify-center text-preset-6 bg-lime-800 text-lime-500 rounded-full p-1 w-5 h-5">
          10
        </span>
      </button>
      <button className="desktop-tabs__tab-button bg-transparent text-preset-3 p-4 text-neutral-50 flex gap-2 border-0 cursor-pointer uppercase">
        Log{" "}
        <span className="desktop-tabs__tab-button-number flex items-center justify-center text-preset-6 bg-lime-800 text-lime-500 rounded-full p-1 w-5 h-5">
          8
        </span>
      </button>
    </div>
  );
}
