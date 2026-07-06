import React from "react";

export default function LogButton() {
  return (
    <button className="log-btn__btn text-preset-5-medium m-2.5 text-neutral-50 bg-neutral-900 py-2 px-3 rounded-lg border-2 border-lime-500 uppercase btn-disabled-text hover:bg-lime-800 hover:disabled:bg-neutral-900 focus:active:bg-lime-500 focus:active:text-neutral-900 focus:active:outline-0 focus:active:outline-offset-0 focus:btn-focus">
      Log Conversion
    </button>
  );
}
