import React from "react";
import iconExchangeVertical from "../../assets/images/icon-exchange-vertical.svg";
import iconExchange from "../../assets/images/icon-exchange.svg";

const iconMap: Record<string, string> = {
  vertical: iconExchangeVertical,
  horizontal: iconExchange,
};

export default function ExchangeButton({ iconName }: ExchangeButton) {
  return (
    <div className="flex items-center justify-center">
      <button
        className={`flex items-center justify-center exchange-btn__btn m-2.5 h-12 w-12 bg-neutral-500 rounded-lg border-2 border-neutral-400 hover:border-neutral-300 active:border-neutral-400 active:btn-focus`}
      >
        <img src={iconMap[iconName]} alt={iconName} />
      </button>
    </div>
  );
}

interface ExchangeButton {
  iconName: string;
}
