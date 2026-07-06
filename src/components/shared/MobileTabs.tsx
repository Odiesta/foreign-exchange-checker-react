import React from "react";

export default function MobileTabs() {
  return (
    <div className="mobile-tabs relative w-1/2" data-value="history">
      <button
        className="mobile-tabs__trigger w-full bg-neutral-700 text-neutral-50 p-3 pr-8 rounded-xl border border-neutral-400 text-preset-3 cursor-pointer flex justify-between items-center gap-2 [background-image:var(--custom-arrow)] bg-no-repeat bg-center bg-cover"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded="false"
        aria-controls="mobile-tabs-listbox"
        aria-activedescendant="option-history"
      >
        <span className="mobile-tabs__text text-preset-3">History</span>
      </button>

      <ul
        id="mobile-tabs-listbox"
        className="mobile-tabs__list hidden absolute top-[calc(100%+4px)] left-0 right-0 list-none m-0 p-1 bg-neutral-700 border border-neutral-400 rounded-lg z-10 "
        role="listbox"
        aria-label="Navigation tabs"
        hidden
      >
        <li
          id="option-history"
          className="mobile-tabs__option bg-transparent p-4 text-neutral-50 flex justify-between items-center gap-2 rounded-lg cursor-pointer"
          role="option"
          aria-selected="true"
          data-value="history"
          tab-index="-1"
        >
          <span className="mobile-tabs__text text-preset-3">History</span>
        </li>
        <li
          id="option-compare"
          className="mobile-tabs__option bg-transparent p-4 text-neutral-50 flex justify-between items-center gap-2 rounded-lg cursor-pointer"
          role="option"
          aria-selected="false"
          data-value="compare"
          tab-index="-1"
        >
          <span className="mobile-tabs__text text-preset-3">Compare</span>
        </li>
        <li
          id="option-favorites"
          className="mobile-tabs__option bg-transparent p-4 text-neutral-50 flex justify-between items-center gap-2 rounded-lg cursor-pointer"
          role="option"
          aria-selected="false"
          data-value="favorites"
          tab-index="-1"
        >
          <span className="mobile-tabs__text text-preset-3">Favorites</span>
          <span className="mobile-tabs__badge flex items-center justify-center text-preset-6 bg-lime-800 text-lime-500 rounded-full p-1 w-5 h-5">
            10
          </span>
        </li>
        <li
          id="option-log"
          className="mobile-tabs__option bg-transparent p-4 text-neutral-50 flex justify-between items-center gap-2 rounded-lg cursor-pointer"
          role="option"
          aria-selected="false"
          data-value="log"
          tab-index="-1"
        >
          <span className="mobile-tabs__text text-preset-3">Log</span>
          <span className="mobile-tabs__badge flex items-center justify-center text-preset-6 bg-lime-800 text-lime-500 rounded-full p-1 w-5 h-5">
            8
          </span>
        </li>
      </ul>
    </div>
  );
}
