import React from "react";
import usFlag from "../../assets/images/flags/us.webp";
import chinaFlag from "../../assets/images/flags/cn.webp";
import iconDown from "../../assets/images/icon-chevron-down.svg";

const flagMap: Record<string, string> = {
  us: usFlag,
  cn: chinaFlag,
};

interface CurrencyButton {
  flag: string;
  name: string;
}

export default function CurrencyButton({ flag, name }: CurrencyButton) {
  return (
    <div className="currency-btn">
      <button
        className="currency-btn__dropdown text-preset-4 p-2.5 h-12 flex items-center gap-2 bg-neutral-500 border-2 border-neutral-400 text-neutral-50 rounded-xl  cursor-pointer hover:bg-neutral-400 active:bg-neutral-500 active:border-neutral-400 hover:btn-focus"
        id="currencyDropdownBtn"
      >
        <img
          src={flagMap[flag]}
          alt={`${flag} Flags`}
          className="currency-btn__img-flag h-5 rounded-full"
        />
        <span>{name}</span>
        <img
          src={iconDown}
          alt="icon down"
          className="currency-btn__img-dropdown"
        />
      </button>
    </div>
  );
}
