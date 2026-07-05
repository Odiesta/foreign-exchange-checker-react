import React from "react";
import LiveRatesList from "./LiveRatesList";

export default function LiveMarketSection() {
  return (
    <div className="flex">
      <div className="shrink-0 bg-lime-500 z-10 flex items-center">
        <p className="text-preset-6 text-neutral-900 uppercase py-3 px-2 ">
          <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full inline-block mr-2"></span>
          Live markets
        </p>
      </div>
      <LiveRatesList />
    </div>
  );
}
