import axios from "axios";
import { Candle, OptionStrike } from "../core/types";
import dotenv from "dotenv";
import path from "path/win32";
import fs from "fs";

dotenv.config();

const BASE_URL = "https://api.dhan.co/v2";
const today = new Date().toISOString().split("T")[0];
const headers = {
  "access-token": process.env.DHAN_ACCESS_TOKEN!,
  "client-id": process.env.DHAN_CLIENT_ID!,
  "Content-Type": "application/json",
};

export class DhanAdapter {

  // 1️ Fetch 5 Minute Candles
  async fetch5MinCandles(): Promise<Candle[]> {

  const today = new Date().toISOString().split("T")[0];

  try {
    const response = await axios.post(
      `${BASE_URL}/charts/intraday`,
      {
        securityId: "13",
        exchangeSegment: "IDX_I",
        instrument: "INDEX",
        interval: "5",
        fromDate: today,
        toDate: today,
      },
      { headers }
    );

    const data = response.data;

    if (!data.open || data.open.length === 0) {
      console.log("No candle data returned.");
      return [];
    }

    const candles: Candle[] = [];

    for (let i = 0; i < data.open.length; i++) {
      candles.push({
        timestamp: data.timestamp[i],
        open: data.open[i],
        high: data.high[i],
        low: data.low[i],
        close: data.close[i],
        volume: data.volume[i],
      });
    }

    return candles;

  } catch (error: any) {

    if (error.response?.status === 400) {
      console.log("Intraday candles not available yet.");
      return [];
    }

    throw error;
  }
}

  // 2️ Fetch Spot Price
  async fetchSpot(): Promise<number> {
  const response = await axios.post(
    `${BASE_URL}/marketfeed/ltp`,
    {
      instruments: [
        {
          securityId: "13",
          exchangeSegment: "IDX_I",
        },
      ],
    },
    { headers }
  );

  const data = response.data.data;

  if (!data || Object.keys(data).length === 0) {
    console.log("No LTP data returned.");
    return 0;
  }

  return data["13"]?.lastPrice || 0;
}

  // 3️ Fetch Option Chain
async fetchOptionChain(expiry: string): Promise<OptionStrike[]> {
  let response;

  try {
    response = await axios.post(
      `${BASE_URL}/optionchain`,
      {
        underlyingScrip: 13,
        underlyingSeg: "IDX_I",
        expiry: expiry,
      },
      { headers }
    );
  } catch (error: any) {
    if (error.response?.status === 400) {
      console.log("Option chain request failed (400).", error.response?.data);
      return [];
    }

    throw error;
  }

  const oc = response.data?.data?.oc;

  if (!oc) {
    console.log("No option chain data.");
    return [];
  }

  const strikes: OptionStrike[] = [];

  for (const strikeKey in oc) {
    const strikeData = oc[strikeKey];

    strikes.push({
      strikePrice: Number(strikeKey),
      ce: strikeData.ce
        ? {
            oi: strikeData.ce.oi,
            volume: strikeData.ce.volume,
            ltp: strikeData.ce.last_price,
          }
        : undefined,
      pe: strikeData.pe
        ? {
            oi: strikeData.pe.oi,
            volume: strikeData.pe.volume,
            ltp: strikeData.pe.last_price,
          }
        : undefined,
    });
  }

  return strikes;
}
}