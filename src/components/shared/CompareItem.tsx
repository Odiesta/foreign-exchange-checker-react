import React from "react";
import FavoriteButton from "./FavoriteButton";

export default function CompareItem() {
  return (
    <div className="compare-item flex justify-between bg-neutral-600 w-[90%] p-4 border border-neutral-500 hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-lime-500 focus-visible:outline-offset-2">
      <div className="compare-item__container flex items-center gap-5">
        <img
          src="../assets/images/flags/gb.webp"
          alt="Great Britain Flag"
          className="compare-item__flag h-8 w-8 rounded-full"
        />
        <div className="compare-item__currency-container flex flex-col gap-1.5">
          <p className="compare-item__currency-name-short text-preset-4 text-neutral-50">
            GBP
          </p>
          <p className="compare-item__currency-name-long text-preset-5 text-neutral-200">
            British Pound
          </p>
        </div>
      </div>

      <div className="compare-item__value-container flex items-center gap-5">
        <div className="compare-item__value-wrapper flex flex-col gap-1.5">
          <p className="compare-item__primary-value text-preset-3 text-neutral-50">
            736.65
          </p>
          <p className="compare-item__secondary-value text-preset-6 text-neutral-200 text-right">
            @ 0.7366
          </p>
        </div>
        <FavoriteButton />
      </div>
    </div>
  );
}
