import React from "react";

export default function CurrencyItem() {
  return (
    <div className="currency-item">
      <button className="currency-item__container grid grid-cols-3 items-center gap-3 bg-transparent border border-transparent rounded-md py-3 px-2 w-64 hover:border-neutral-200 focus:border-lime-500">
        <img
          src="../assets/images/flags/us.webp"
          alt="US Flag"
          className="currency-item__flag w-5 h-5 rounded-full"
        />
        <span className="currency-item__name-short text-preset-4 text-neutral-50">
          USD
        </span>
        <span className="currency-item__name-long text-preset-5 text-neutral-200">
          US Dollar
        </span>
        <img
          src="../assets/images/icon/icon-check.svg"
          alt="Checkmark"
          className="currency-item__checkmark justify-end"
        />
      </button>
    </div>
  );
}
