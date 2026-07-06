import React from "react";

export default function TabButton() {
  return (
    <button className="tab-btn__btn text-preset-3 m-2.5 text-neutral-50 bg-neutral-600 py-2 px-3 border-2 border-transparent uppercase cursor-pointer btn-disabled-text hover:bg-neutral-500 hover:border-b-2 hover:border-b-lime-500 hover:disabled:bg-neutral-900 focus:active:outline-0 focus:active:outline-offset-0 focus:border-2 focus:border-lime-500 focus:rounded-lg">
      History <span className="tab-btn__number">4</span>
    </button>
  );
}
