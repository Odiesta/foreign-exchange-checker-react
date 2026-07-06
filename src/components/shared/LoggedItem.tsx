import React from "react";

export default function LoggedItem() {
  return (
    <div className="logged-item flex justify-between bg-neutral-600 p-3 w-[90%] border border-neutral-500 rounded-2xl hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 md:p-4">
      <div className="logged-item__container flex flex-col justify-center gap-1 md:flex-row md:items-center md:gap-10">
        <div className="logged-item__currency-container">
          <p className="logged-item__conversion-time text-preset-4 text-neutral-200">
            20M
          </p>
        </div>
        <div className="logged-item__currency-wrapper flex items-center gap-2">
          <p className="logged-item__currency-name-short text-preset-4 text-neutral-50">
            USD
          </p>
          <img
            src="../assets/images/icon/icon-arrow-right.svg"
            alt="Arrow Right"
            className="logged-item__arrow-right"
          />
          <p className="logged-item__currency-name-short text-preset-4 text-neutral-50">
            EUR
          </p>
        </div>
      </div>

      <div className="logged-item__amount-container flex items-center gap-1">
        <div className="logged-item__amount-wrapper flex flex-col gap-1 md:flex-row md:items-center md:gap-5">
          <p className="logged-item__amount-from text-preset-3 text-neutral-100">
            1,000.00
          </p>
          <p className="logged-item__amount-to text-preset-3 text-lime-500 text-right md:text-left">
            853.02
          </p>
        </div>
        <button className="delete-btn__btn"></button>
      </div>
    </div>
  );
}
