import React from "react";
import BrandLogo from "./BrandLogo";
import HeaderInfoText from "./HeaderInfoText";

export default function AppHeader() {
  return (
    <div className="flex gap-1 p-4 justify-between items-center">
      <BrandLogo />
      <HeaderInfoText />
    </div>
  );
}
