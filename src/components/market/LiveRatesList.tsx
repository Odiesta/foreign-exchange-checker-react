import React from "react";
import LiveRateItem from "./LiveRateItem";

export default function LiveRatesList() {
  return (
    <div className="flex marquee-track">
      <LiveRateItem />
      <LiveRateItem />
      <LiveRateItem />
      <LiveRateItem />
      <LiveRateItem />
      <LiveRateItem />
    </div>
  );
}
