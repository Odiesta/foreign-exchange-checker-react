import React from "react";

export default function CurrencyButton() {
  return (
    <div className="currency-btn relative m-4">
      <button
        className="currency-btn__dropdown text-preset-4 p-2.5 h-12 flex items-center gap-2 bg-neutral-500 border-2 border-neutral-400 text-neutral-50 rounded-sm max-w-6xl w-full cursor-pointer hover:bg-neutral-400 active:bg-neutral-500 active:border-neutral-400 hover:btn-focus"
        id="currencyDropdownBtn"
      >
        <img
          src="../assets/images/flags/us.webp"
          alt="US Flags"
          className="currency-btn__img-flag h-5 rounded-full"
        />
        <span>USD</span>
        <img
          src="../assets/images/icon/icon-chevron-down.svg"
          alt="icon down"
          className="currency-btn__img-dropdown"
        />
      </button>

      <div
        className="currency-btn__dropdown-content hidden absolute z-10 mt-4"
        id="currencyDropdownContent"
      >
        <button className="currency-btn__dropdown currency-btn__link text-preset-4 p-2.5 h-12 flex items-center gap-2 bg-neutral-500 border-2 border-neutral-400 text-neutral-50 rounded-sm max-w-6xl w-6xl cursor-pointer hover:bg-neutral-400 active:bg-neutral-500 active:border-neutral-400 hover:btn-focus">
          <img
            src="../assets/images/flags/cn.webp"
            alt="China Flags"
            className="currency-btn__img-flag h-5 rounded-full"
          />
          <span>CN</span>
        </button>
        <button className="currency-btn__dropdown currency-btn__link text-preset-4 p-2.5 h-12 flex items-center gap-2 bg-neutral-500 border-2 border-neutral-400 text-neutral-50 rounded-sm max-w-6xl w-6xl cursor-pointer hover:bg-neutral-400 active:bg-neutral-500 active:border-neutral-400 hover:btn-focus">
          <img
            src="../assets/images/flags/gb.webp"
            alt="Great Britain Flags"
            className="currency-btn__img-flag h-5 rounded-full"
          />
          <span>GB</span>
        </button>
        <button className="currency-btn__dropdown currency-btn__link text-preset-4 p-2.5 h-12 flex items-center gap-2 bg-neutral-500 border-2 border-neutral-400 text-neutral-50 rounded-sm max-w-6xl w-6xl cursor-pointer hover:bg-neutral-400 active:bg-neutral-500 active:border-neutral-400 hover:btn-focus">
          <img
            src="../assets/images/flags/id.webp"
            alt="Indonesia Flags"
            className="currency-btn__img-flag h-5 rounded-full"
          />
          <span>ID</span>
        </button>
      </div>
    </div>
  );
}
