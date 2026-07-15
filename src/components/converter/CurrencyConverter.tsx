import React from "react";
import CurrencyButton from "../shared/CurrencyButton";
import ExchangeButton from "../shared/ExchangeButton";
import AmountInput from "../shared/AmountInput";
import star from "../../assets/images/icon-star-filled.svg";
import LogButton from "../shared/LogButton";
import arrowDown from "../../assets/images/icon-chevron-down.svg";
import CurrencyChart from "../shared/CurrencyChart";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import MobileTabs from "../shared/MobileTabs";
import DesktopTabs from "../shared/DesktopTabs";

const data = [
  { date: "Apr 14", value: 0.854 },
  { date: "Apr 16", value: 0.858 },
  { date: "Apr 18", value: 0.848 },
  { date: "Apr 20", value: 0.856 },
  { date: "Apr 22", value: 0.846 },
  { date: "Apr 24", value: 0.843 },
  { date: "Apr 26", value: 0.851 },
  { date: "Apr 28", value: 0.842 },
  { date: "May 02", value: 0.848 },
  { date: "May 06", value: 0.86 },
  { date: "May 10", value: 0.849 },
  { date: "May 12", value: 0.862 },
  { date: "May 14", value: 0.859 },
];

interface CustomTickProps {
  x?: number;
  y?: number;
  payload?: { value: string };
  index?: number;
  visibleTicksCount?: number;
}

const CustomTick = ({
  x,
  y,
  payload,
  index,
  visibleTicksCount,
}: CustomTickProps) => {
  // Geser label pertama ke kanan, label terakhir ke kiri
  let dx = 0;
  if (index === 0) dx = 20;
  if (visibleTicksCount && index === visibleTicksCount - 1) dx = 0;

  return (
    <text
      x={x}
      y={y}
      dx={dx}
      dy={10}
      fill="#a1a1aa"
      fontSize={12}
      textAnchor="middle"
    >
      {payload?.value}
    </text>
  );
};

export default function CurrencyConverter() {
  return (
    <div className="px-4 mt-8 py-4">
      <p className="uppercase text-preset-2 text-neutral-50">Check the rate</p>
      <div className="mt-4 bg-neutral-700 rounded-xl">
        <div className="p-4 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-2.5">
          <div className="bg-neutral-600 p-4 rounded-lg">
            <p className="uppercase text-neutral-100">Send</p>
            <div className="flex mt-5 items-center justify-between">
              <AmountInput type="Send" />

              <CurrencyButton flag="us" name="USD" />
            </div>
          </div>

          <div className="flex md:hidden items-center justify-center">
            <ExchangeButton iconName="vertical" />
          </div>
          <div className="hidden md:flex items-center justify-center">
            <ExchangeButton iconName="horizontal" />
          </div>

          <div className="bg-neutral-600 p-4 rounded-lg">
            <p className="uppercase text-neutral-100">Receive</p>
            <div className="flex mt-5 items-center justify-between">
              <AmountInput type="Receive" />
              <CurrencyButton flag="cn" name="CNY" />
            </div>
          </div>
        </div>

        <hr className=" border-t-neutral-500 border-t-2 w-full border-dashed mt-2.5" />

        <div className="p-4 text-center md:flex md:items-center md:justify-between">
          <p className="text-preset-6 md:text-preset-5 text-neutral-50 uppercase">
            1 USD = 0.8530 EUR
          </p>
          <div className="flex gap-2 justify-center mt-4 md:mt-0">
            <button className="text-neutral-900 flex items-center justify-center bg-lime-500 px-3 py-2 rounded-lg text-preset-5-medium">
              <img src={star} alt="Star" className="brightness-0 w-4 h-4" />{" "}
              <span className="ml-1">FAVORITED</span>
            </button>
            <LogButton />
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="md:hidden">
          <MobileTabs />
        </div>
        <div className="hidden md:flex">
          <DesktopTabs />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-[auto_auto_auto_auto] mt-4 gap-2.5 md:w-fit">
        <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
          <p className="uppercase text-preset-4 text-neutral-100">Open</p>
          <p className="text-preset-2 text-neutral-50">0.8516</p>
        </div>
        <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
          <p className="uppercase text-preset-4 text-neutral-100">Last</p>
          <p className="text-preset-2 text-neutral-50">0.8530</p>
        </div>
        <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
          <p className="uppercase text-preset-4 text-neutral-100">Change</p>
          <p className="text-preset-2 text-green-500">+0.0014</p>
        </div>
        <div className="py-3 pl-5 pr-10 grid gap-5 bg-neutral-700 rounded-xl">
          <p className="uppercase text-preset-4 text-neutral-100">% Change</p>
          <p className="text-preset-2 text-green-500">▲ +0.16%</p>
        </div>
      </div>

      <div className="mt-5 flex rounded-lg bg-neutral-700 w-fit">
        <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
          1d
        </button>
        <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
          1w
        </button>
        <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
          1m
        </button>
        <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
          3m
        </button>
        <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
          1y
        </button>
        <button className="uppercase px-4 py-3 text-neutral-200 text-preset-5 ">
          5y
        </button>
      </div>

      <div className="bg-neutral-700 my-4 px-3 py-4 rounded-xl overflow-visible">
        <div className="flex justify-between items-center mb-4">
          <p className="text-neutral-50 text-preset-3-medium">USD/EUR</p>
          <p className="uppercase text-preset-5 text-neutral-100">
            0.8530 · May 14 16:00 cet
          </p>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart
            data={data}
            margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cef739" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#cef739" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#52525b"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              ticks={[
                data[0].date,
                data[Math.floor(data.length / 2)].date,
                data[data.length - 1].date,
              ]}
              tick={<CustomTick />}
              axisLine={{ stroke: "#52525b" }}
              tickLine={false}
              tickMargin={10}
            />

            <YAxis
              domain={["auto", "auto"]}
              tick={{ fill: "#a1a1aa", fontSize: 12 }}
              tickCount={3}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => value.toFixed(3)}
              tickMargin={15}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#27272a",
                border: "1px solid #52525b",
                borderRadius: "8px",
                color: "#fafafa",
              }}
            />

            <Area
              type="linear"
              dataKey="value"
              fill="url(#lineFill)"
              stroke="none"
            />

            <Line
              type="linear"
              dataKey="value"
              stroke="#cef739"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#cef739" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
