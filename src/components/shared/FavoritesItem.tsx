import React from "react";
import FavoriteButton from "./FavoriteButton";

export default function FavoritesItem() {
  return (
    <div className="favorites-item flex justify-between bg-neutral-600 w-[90%] p-2 border border-neutral-500 rounded-2xl hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-lime-500 focus-visible:outline-offset-2">
      <div className="favorites-item__currency-container flex items-center gap-2">
        <p className="favorites-item__currency-name-short text-preset-4 text-neutral-50">
          USD
        </p>
        <img
          src="../assets/images/icon/icon-arrow-right.svg"
          alt="Arrow Right"
          className="favorites-item__arrow-right"
        />
        <p className="favorites-item__currency-name-short text-preset-4 text-neutral-50">
          EUR
        </p>
      </div>

      <div className="favorites-item__price-container flex items-center gap-5">
        <div className="favorites-item__price-wrapper flex flex-col gap-1.5">
          <p className="favorites-item__exchange-rate text-preset-3 text-neutral-50">
            0.8530
          </p>
          <p className="favorites-item__price-change text-preset-6 text-green-500 text-right">
            ▲ +0.16%
          </p>
        </div>

        <FavoriteButton />
      </div>
    </div>
  );
}
