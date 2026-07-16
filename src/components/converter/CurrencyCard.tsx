import React from "react";
import AmountInput from "../shared/AmountInput";
import CurrencyButton from "../shared/CurrencyButton";

interface CurrencyCard {
  actionText: string;
  flag: string;
  currencyAbbreviate: string;
}

export default function CurrencyCard({
  actionText,
  flag,
  currencyAbbreviate,
}: CurrencyCard) {
  return (
    <div className="bg-neutral-600 p-4 rounded-lg">
      <p className="uppercase text-neutral-100 text-preset-4">{actionText}</p>
      <div className="flex mt-5 items-center justify-between">
        <AmountInput type={actionText} />

        <CurrencyButton flag={flag} name={currencyAbbreviate} />
      </div>
    </div>
  );
}
