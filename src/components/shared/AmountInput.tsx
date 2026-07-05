import React from "react";

export default function AmountInput() {
  return (
    <div className="amount-input">
      <input
        type="number"
        className="amount-input__input bg-neutral-700 p-1 border-0 border-b border-b-neutral-600 text-neutral-50 placeholder:text-neutral-200 hover:border-b-neutral-200 focus:outline-0 focus:border-[3px] focus:border-lime-500 focus:rounded-2xl amount-input"
        placeholder="0"
      />
    </div>
  );
}
