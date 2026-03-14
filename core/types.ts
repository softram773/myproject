// Market Candle
export interface Candle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Option Chain Entry (Single Strike)
export interface OptionStrike {
  strikePrice: number;
  ce?: {
    oi: number;
    volume: number;
    ltp: number;
  };
  pe?: {
    oi: number;
    volume: number;
    ltp: number;
  };
}

// OI Bias Type
export type OIBias =
  | "PUT_DOMINANT"
  | "CALL_DOMINANT"
  | "NEUTRAL";

// Trade Plan
export interface TradePlan {
  bias: "BULLISH" | "BEARISH";
  entry: number;
  stopLoss: number;
  target: number;
  rrRatio: number;
}

// Full Signal Output (Logged + Printed)
export interface SignalOutput {
  timestamp: string;
  instrument: string;
  spot: number;
  rsi: number;
  support: number;
  resistance: number;
  oiBias: OIBias;
  tradePlan: TradePlan | null;
}