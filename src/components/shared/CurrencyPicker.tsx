import React from "react";
import SearchInput from "./SearchInput";
import CurrencyItem from "./CurrencyItem";

export default function CurrencyPicker() {
  return (
    <div className="currency-picker p-2 border border-neutral-400 rounded-xl">
      <SearchInput />
      <div className="currency-picker__content-container border-none border-b border-b-neutral-500 flex justify-between p-2 mt-2.5 mb-1">
        <p className="currency-picker__title text-preset-5  text-neutral-200">
          Popular
        </p>
        <p className="currency-picker__number text-preset-5 text-neutral-200">
          3
        </p>
      </div>
      <CurrencyItem />
      <CurrencyItem />
      <CurrencyItem />
      <div className="currency-picker__content-container border-none border-b border-b-neutral-500 flex justify-between p-2 mt-2.5 mb-1">
        <p className="currency-picker__title text-preset-5  text-neutral-200">
          Other Currencies
        </p>
        <p className="currency-picker__number text-preset-5 text-neutral-200">
          52
        </p>
      </div>
      <CurrencyItem />
      <CurrencyItem />
      <CurrencyItem />
      <CurrencyItem />
      <CurrencyItem />
    </div>
  );
}
