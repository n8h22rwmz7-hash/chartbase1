import { useState } from "react";

const NAV = ["Home", "Candlesticks", "Chart Patterns", "Glossary", "Pro"];

// ── DATA ─────────────────────────────────────────────────────────────────────

const candlePatterns = [
  {
    category: "Single Candle", accent: "#00e5ff",
    items: [
      { name: "Bullish Marubozu", meaning: "Buyers controlled the entire session. No wicks. Maximum buying pressure.", candles: [{ open: 70, close: 20, high: 20, low: 70, color: "#00e676" }] },
      { name: "Bearish Marubozu", meaning: "Sellers controlled the entire session. No wicks. Maximum selling pressure.", candles: [{ open: 20, close: 70, high: 20, low: 70, color: "#ff1744" }] },
      { name: "Doji", meaning: "Open and close are nearly equal. Market is in complete indecision.", candles: [{ open: 45, close: 45, high: 15, low: 75, color: "#ffeb3b" }] },
      { name: "Hammer", meaning: "Sellers pushed price down hard but buyers fully recovered it. Bullish reversal at support.", candles: [{ open: 35, close: 30, high: 28, low: 75, color: "#00e676" }] },
      { name: "Shooting Star", meaning: "Buyers pushed price up hard but sellers fully recovered it. Bearish reversal at resistance.", candles: [{ open: 65, close: 70, high: 15, low: 72, color: "#ff1744" }] },
      { name: "Spinning Top", meaning: "Small body with long wicks on both sides. Neither side won. Indecision in the middle of a trend.", candles: [{ open: 42, close: 48, high: 15, low: 75, color: "#ffeb3b" }] },
      { name: "Inverted Hammer", meaning: "Long upper wick on a downtrend. Buyers attempted a push. Possible bullish reversal — needs confirmation.", candles: [{ open: 65, close: 60, high: 15, low: 67, color: "#00e676" }] },
      { name: "Hanging Man", meaning: "Looks like a hammer but appears in an uptrend. Sellers are starting to emerge. Bearish warning.", candles: [{ open: 35, close: 30, high: 28, low: 75, color: "#ff1744" }] },
    ],
  },
  {
    category: "Two Candle", accent: "#ff6b35",
    items: [
      { name: "Bullish Engulfing", meaning: "A large green candle completely engulfs the prior red candle. Buyers took full control.", candles: [{ open: 40, close: 55, high: 38, low: 57, color: "#ff1744" }, { open: 60, close: 30, high: 28, low: 62, color: "#00e676" }] },
      { name: "Bearish Engulfing", meaning: "A large red candle completely engulfs the prior green candle. Sellers took full control.", candles: [{ open: 55, close: 40, high: 38, low: 57, color: "#00e676" }, { open: 30, close: 62, high: 28, low: 64, color: "#ff1744" }] },
      { name: "Bullish Harami", meaning: "A small green candle forms inside a prior large red candle. Selling momentum is stalling.", candles: [{ open: 30, close: 70, high: 25, low: 75, color: "#ff1744" }, { open: 55, close: 45, high: 43, low: 57, color: "#00e676" }] },
      { name: "Bearish Harami", meaning: "A small red candle forms inside a prior large green candle. Buying momentum is stalling.", candles: [{ open: 70, close: 30, high: 25, low: 75, color: "#00e676" }, { open: 45, close: 55, high: 43, low: 57, color: "#ff1744" }] },
      { name: "Tweezer Top", meaning: "Two candles hit the exact same high. Resistance is being double-confirmed. Bearish reversal.", candles: [{ open: 55, close: 25, high: 20, low: 57, color: "#00e676" }, { open: 30, close: 55, high: 20, low: 57, color: "#ff1744" }] },
      { name: "Tweezer Bottom", meaning: "Two candles hit the exact same low. Support is being double-confirmed. Bullish reversal.", candles: [{ open: 40, close: 70, high: 38, low: 75, color: "#ff1744" }, { open: 65, close: 38, high: 36, low: 75, color: "#00e676" }] },
    ],
  },
  {
    category: "Three Candle", accent: "#b14fff",
    items: [
      { name: "Morning Star", meaning: "Large red, small indecision candle, then large green. Bearish trend reversing upward.", candles: [{ open: 25, close: 65, high: 22, low: 68, color: "#ff1744" }, { open: 70, close: 73, high: 65, low: 78, color: "#ffeb3b" }, { open: 72, close: 30, high: 28, low: 75, color: "#00e676" }] },
      { name: "Evening Star", meaning: "Large green, small indecision candle, then large red. Bullish trend reversing downward.", candles: [{ open: 65, close: 25, high: 22, low: 68, color: "#00e676" }, { open: 22, close: 18, high: 15, low: 25, color: "#ffeb3b" }, { open: 20, close: 60, high: 18, low: 63, color: "#ff1744" }] },
      { name: "Three White Soldiers", meaning: "Three consecutive large green candles. Strong sustained buying pressure. Reliable uptrend signal.", candles: [{ open: 65, close: 40, high: 38, low: 67, color: "#00e676" }, { open: 52, close: 28, high: 26, low: 54, color: "#00e676" }, { open: 38, close: 15, high: 13, low: 40, color: "#00e676" }] },
      { name: "Three Black Crows", meaning: "Three consecutive large red candles. Strong sustained selling pressure. Reliable downtrend signal.", candles: [{ open: 30, close: 55, high: 28, low: 57, color: "#ff1744" }, { open: 42, close: 65, high: 40, low: 67, color: "#ff1744" }, { open: 55, close: 78, high: 53, low: 80, color: "#ff1744" }] },
      { name: "Three Inside Up", meaning: "Bearish harami followed by a confirming green candle. Bullish reversal now confirmed.", candles: [{ open: 25, close: 65, high: 22, low: 68, color: "#ff1744" }, { open: 55, close: 45, high: 43, low: 57, color: "#00e676" }, { open: 40, close: 20, high: 18, low: 42, color: "#00e676" }] },
      { name: "Three Inside Down", meaning: "Bullish harami followed by a confirming red candle. Bearish reversal now confirmed.", candles: [{ open: 65, close: 25, high: 22, low: 68, color: "#00e676" }, { open: 45, close: 55, high: 43, low: 57, color: "#ff1744" }, { open: 50, close: 72, high: 48, low: 74, color: "#ff1744" }] },
    ],
  },
];

const chartPatterns = [
  {
    label: "BULLISH", accent: "#00e676",
    items: [
      { name: "Bull Flag", meaning: "Strong upward impulse followed by a controlled pullback. Sellers testing the move but lack conviction. Price compresses before continuing upward." },
      { name: "Ascending Triangle", meaning: "Buyers consistently pushing higher lows against fixed resistance. Supply at that level is being absorbed. Eventually it runs out and price breaks through." },
      { name: "Cup & Handle", meaning: "Full market cycle of selling, bottoming, and recovery back to prior high. The handle is a final shakeout of weak hands before the breakout." },
      { name: "Double Bottom (W)", meaning: "Price found the same floor twice and rejected it both times. Sellers failed to push lower. Demand is confirmed at that level." },
      { name: "Inverse Head & Shoulders", meaning: "Three failed attempts to push price lower, middle being the most aggressive. Each failure signals declining selling pressure until buyers take full control." },
      { name: "Falling Wedge", meaning: "Both support and resistance slope downward but converge. Buyers slowly taking over despite the visual downtrend. Breakout signals reversal." },
      { name: "Wyckoff Accumulation", meaning: "Institutional buying phase disguised as sideways choppy action. Smart money loading positions before the markup phase begins." },
      { name: "Triple Bottom", meaning: "Price tests the same support three times and holds every time. Stronger conviction than double bottom. Breakout is decisive." },
    ],
  },
  {
    label: "BEARISH", accent: "#ff1744",
    items: [
      { name: "Bear Flag", meaning: "Strong downward impulse followed by a controlled bounce. Buyers testing the move but lack conviction. Price compresses before continuing lower." },
      { name: "Descending Triangle", meaning: "Sellers consistently pushing lower highs against fixed support. Demand at that level is being exhausted. Eventually it runs out and price breaks down." },
      { name: "Head & Shoulders", meaning: "Three failed attempts to push price higher, middle being the strongest. Each failure signals declining buying pressure until sellers take full control." },
      { name: "Double Top (M)", meaning: "Price hit the same ceiling twice and got rejected both times. Buyers failed to push higher. Supply is confirmed at that level." },
      { name: "Rising Wedge", meaning: "Higher highs and higher lows but range is narrowing. Momentum deteriorating despite appearance of uptrend. Breakdown is inevitable." },
      { name: "Wyckoff Distribution", meaning: "Institutional selling phase disguised as sideways action. Smart money unloading positions before the markdown phase begins." },
      { name: "Triple Top", meaning: "Price tests the same resistance three times and fails every time. Stronger conviction than double top. Breakdown is decisive." },
      { name: "Parabolic Blow-Off Top", meaning: "Steep accelerating rally that exhausts all buyers at once. Sharp reversal follows. Often marks the absolute top of a trend." },
    ],
  },
  {
    label: "NEUTRAL", accent: "#ffeb3b",
    items: [
      { name: "Symmetrical Triangle", meaning: "Price compresses into a converging point of lower highs and higher lows. Pure indecision. The breakout direction determines the next significant move." },
      { name: "Rectangle Trading Range", meaning: "Price repeatedly rejected at the same resistance and support. Both sides equal in strength. Wait for a breakout with volume to confirm direction." },
      { name: "Broadening Formation", meaning: "Higher highs and lower lows simultaneously. Neither side in control. Volatility expanding. Do not trade until one side clearly breaks out." },
    ],
  },
];

const glossary = [
  { term: "Support", def: "A price level where demand is strong enough to prevent further decline. Buyers consistently step in at this level." },
  { term: "Resistance", def: "A price level where supply is strong enough to prevent further rise. Sellers consistently step in at this level." },
  { term: "Breakout", def: "Price moves decisively beyond a support or resistance level. Ideally confirmed with high volume." },
  { term: "Volume", def: "The number of shares or contracts traded. High volume validates a move. Low volume questions it." },
  { term: "Trend", def: "The general direction of price over time. Uptrend = higher highs and higher lows. Downtrend = lower highs and lower lows." },
  { term: "Consolidation", def: "A period where price moves sideways after a strong move. Energy building before the next directional push." },
  { term: "Reversal", def: "Price changes its primary direction. A downtrend becomes an uptrend or vice versa." },
  { term: "Continuation", def: "Price resumes its primary direction after a brief pause or consolidation." },
  { term: "Stop Loss", def: "A pre-defined price level where you exit a losing trade to limit damage. Non-negotiable risk management." },
  { term: "Risk/Reward", def: "The ratio of potential loss to potential gain. A 1:3 ratio means risking $1 to make $3. Minimum acceptable is 1:2." },
  { term: "Timeframe", def: "The period each candle represents. 1m, 5m, 1H, 4H, 1D, 1W. Higher timeframes carry more weight." },
  { term: "Confluence", def: "Multiple signals aligning at the same level or time. The more confluence, the higher the probability of a reaction." },
  { term: "Liquidity", def: "How easily an asset can be bought or sold without moving the price. High liquidity = tight spreads, fast execution." },
  { term: "Momentum", def: "The speed and strength of a price move. Strong momentum = follow through likely. Weak momentum = reversal risk." },
  { term: "Retracement", def: "A temporary pullback within a trend before it continues in the original direction. Not a reversal." },
  { term: "Wick / Shadow", def: "The thin lines above and below a candle body. Represent the high and low of the session. Long wicks signal rejection." },
];

const proContent = [
  {
    title: "Reading Wicks Precisely",
    icon: "📍",
    content: [
      { label: "Long upper wick", text: "Buyers pushed price up aggressively but sellers rejected it entirely. The longer the wick relative to the body, the stronger the rejection. This is supply stepping in hard." },
      { label: "Long lower wick", text: "Sellers pushed price down aggressively but buyers absorbed it entirely. The longer the wick, the stronger the demand. This is buyers defending a level." },
      { label: "Wick into key level", text: "A wick that pokes into support or resistance and closes back out is more significant than a candle that never reached it. It shows the level was tested and held." },
      { label: "Back-to-back wicks", text: "Two consecutive candles wicking in the same direction at the same level is a strong rejection signal. Tweezer tops and bottoms fall into this category." },
    ],
  },
  {
    title: "Volume Confirmation Rules",
    icon: "📊",
    content: [
      { label: "Breakout with high volume", text: "The only breakout worth trading. Volume confirms that real participants are behind the move. Low-volume breakouts fail at a high rate — they are traps." },
      { label: "Breakout with low volume", text: "Treat it as a fakeout until proven otherwise. Wait for a retest of the broken level with volume before entering." },
      { label: "Volume on reversal candles", text: "A hammer or engulfing pattern with 2x+ average volume is significantly more reliable. Volume confirms the conviction of the reversal." },
      { label: "Declining volume in consolidation", text: "Normal and healthy. Means neither side is committing. The breakout from that consolidation will reveal who steps in first." },
      { label: "Rising volume in a trend", text: "Confirms trend health. The trend is likely to continue. Falling volume during a trend signals exhaustion — a reversal may be near." },
    ],
  },
  {
    title: "Entry, Stop Loss & Target Rules",
    icon: "🎯",
    content: [
      { label: "Entry — aggressive", text: "Enter at the close of the signal candle. Higher risk, better price. Only valid when the setup is textbook and context is strong." },
      { label: "Entry — conservative", text: "Wait for a retest of the broken level after the signal. Lower risk, worse price. Higher probability of success." },
      { label: "Stop loss placement", text: "Always place the stop beyond the structure that invalidates your trade. For a bullish setup, stop goes below the pattern's lowest point. Never use arbitrary pip/point stops." },
      { label: "Target — measured move", text: "Measure the height of the pattern and project it from the breakout point. This gives a technically derived target, not a guess." },
      { label: "Target — next key level", text: "Always check where the next major support or resistance sits. If the measured move target is sitting right inside a major opposing level, reduce your target." },
    ],
  },
  {
    title: "Pattern + Support/Resistance Confluence",
    icon: "🔗",
    content: [
      { label: "Pattern at key level", text: "A bull flag forming right above a major support level is significantly more powerful than one forming in open space. The level adds a reason for buyers to step in." },
      { label: "Multiple timeframe alignment", text: "If the daily chart shows a double bottom at a major support, and the 1H chart shows a bullish engulfing at the same level — that is high-confluence. Take it seriously." },
      { label: "Round numbers", text: "Price reacts to round numbers ($100, $1000, $50,000) because large orders cluster there. A pattern forming at a round number has extra weight." },
      { label: "Previous highs and lows", text: "Old highs become resistance. Old lows become support. A pattern forming exactly at a prior swing high or low is a setup with structural reason behind it." },
    ],
  },
  {
    title: "Common Beginner Mistakes",
    icon: "⚠️",
    content: [
      { label: "Trading patterns in isolation", text: "A pattern means nothing without context. A head and shoulders in a downtrend is not a reversal signal — it is a continuation. Always identify the trend first." },
      { label: "Entering on the first candle", text: "Most false signals come from impatient entries. Let the pattern complete. Let the breakout candle close. Confirmation costs you a few points and saves you from traps." },
      { label: "Ignoring volume", text: "Volume is the one indicator that never lies. A pattern without supporting volume is a suggestion. A pattern with volume is a signal." },
      { label: "Moving the stop loss", text: "The moment you move a stop to give a losing trade more room, you have broken your risk plan. Your stop loss is based on trade invalidation — not feelings." },
      { label: "Trading every pattern you see", text: "Selectivity is an edge. Wait for the setups where pattern, trend, level, and volume all align. Trading only A+ setups is more profitable than trading everything." },
    ],
  },
  {
    title: "Timeframe Guide",
    icon: "⏱️",
    content: [
      { label: "1 minute / 5 minute", text: "Noise-heavy. Only useful for precision entry timing after the setup is identified on a higher timeframe. Never use to identify the setup itself." },
      { label: "15 minute / 30 minute", text: "Intraday context. Good for day traders who want to see short-term structure within the session." },
      { label: "1 Hour", text: "The primary timeframe for swing entries. Clean structure, enough data to be meaningful, not too slow." },
      { label: "4 Hour", text: "Where the real setups form. Use this to identify the pattern, then drop to 1H for entry. Most professional swing traders live on this timeframe." },
      { label: "Daily", text: "The trend timeframe. Always check the daily before any trade. If the daily trend opposes your trade, your probability drops significantly." },
      { label: "Weekly", text: "Macro structure. Defines the major support and resistance levels that hold for months. Use it to avoid trading into a major wall." },
    ],
  },
  {
    title: "How to Build a Trade Plan",
    icon: "📋",
    content: [
      { label: "Step 1 — Identify the trend", text: "Check the daily and 4H chart. Is price making higher highs and higher lows? Lower highs and lower lows? Sideways? You trade in the direction of the trend or you don't trade." },
      { label: "Step 2 — Mark key levels", text: "Draw your major support and resistance. Mark prior swing highs and lows. These are the areas where something will happen." },
      { label: "Step 3 — Wait for the pattern", text: "Do not force it. Wait for a recognizable pattern to form at or near a key level. The convergence of pattern and level is your signal." },
      { label: "Step 4 — Define entry", text: "Decide before the candle closes whether you are entering aggressively or waiting for a retest. Write it down." },
      { label: "Step 5 — Define the stop", text: "Place it at the level that proves the trade is wrong. Not close, not arbitrary. At the structural invalidation point." },
      { label: "Step 6 — Define the target", text: "Use measured move or next key level. Calculate your risk/reward. If it is below 1:2, do not take the trade." },
      { label: "Step 7 — Execute and journal", text: "Take the trade exactly as planned. Record the setup, entry, stop, target, and result. Review weekly. This is how you improve." },
    ],
  },
];

// ── CANDLE SVG ────────────────────────────────────────────────────────────────

function Candle({ open, close, high, low, color, width = 26 }) {
  const H = 90;
  const bodyTop = Math.min(open, close);
  const bodyH = Math.max(Math.abs(close - open), 3);
  const cx = width / 2;
  return (
    <svg width={width} height={H} style={{ overflow: "visible" }}>
      <line x1={cx} y1={high} x2={cx} y2={low} stroke={color} strokeWidth={1.5} />
      <rect x={cx - width * 0.32} y={bodyTop} width={width * 0.64} height={bodyH} fill={color} rx={2}
        style={{ filter: `drop-shadow(0 0 5px ${color}99)` }} />
    </svg>
  );
}

// ── PAYWALL MODAL ─────────────────────────────────────────────────────────────

function PaywallModal({ onClose }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
      backdropFilter: "blur(8px)",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0d1120", border: "1px solid rgba(255,215,0,0.3)",
        borderRadius: 16, padding: 28, maxWidth: 380, width: "100%",
        boxShadow: "0 0 60px rgba(255,215,0,0.08)",
      }}>
        {!done ? (
          <>
            <div style={{ fontSize: 10, letterSpacing: 4, color: "#ffd700", textTransform: "uppercase", marginBottom: 8 }}>Chartbase Pro</div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "#fff", marginBottom: 4, letterSpacing: 2 }}>Unlock Everything</div>
            <div style={{ color: "#ffffff55", fontSize: 12, marginBottom: 20, lineHeight: 1.6 }}>
              Get full access to advanced content, entry rules, trade plans, and professional tricks.
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
              {["Wick reading techniques", "Volume confirmation rules", "Entry, stop loss & target rules", "Pattern + S/R confluence guide", "Common beginner mistakes", "Timeframe guide", "Full trade plan framework"].map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, color: "#ffffffaa", fontSize: 12 }}>
                  <span style={{ color: "#ffd700" }}>✓</span> {f}
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(255,215,0,0.06)", border: "1px solid rgba(255,215,0,0.15)", borderRadius: 10, padding: "12px 16px", marginBottom: 20, textAlign: "center" }}>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, color: "#ffd700", letterSpacing: 2 }}>4.99</span>
              <span style={{ color: "#ffffff55", fontSize: 12 }}> € / $ / £ per month</span>
              <div style={{ color: "#ffffff33", fontSize: 10, marginTop: 2 }}>Cancel anytime</div>
            </div>

            <input
              value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email to get started"
              style={{
                width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8, padding: "11px 14px", color: "#fff", fontSize: 12,
                fontFamily: "'DM Mono',monospace", outline: "none", marginBottom: 10, boxSizing: "border-box",
              }}
            />
            <button onClick={() => email.includes("@") && setDone(true)} style={{
              width: "100%", background: "#ffd700", border: "none", borderRadius: 8,
              padding: "12px", color: "#000", fontSize: 13, fontWeight: 700,
              fontFamily: "'DM Mono',monospace", cursor: "pointer", letterSpacing: 1,
            }}>
              GET PRO ACCESS →
            </button>
            <div style={{ color: "#ffffff22", fontSize: 10, textAlign: "center", marginTop: 10 }}>
              Payments coming soon via Stripe · Secure checkout
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "#ffd700", letterSpacing: 2, marginBottom: 8 }}>You're on the list</div>
            <div style={{ color: "#ffffffaa", fontSize: 13, lineHeight: 1.7 }}>
              We'll notify you at <span style={{ color: "#fff" }}>{email}</span> the moment Pro goes live. You'll be first in.
            </div>
            <button onClick={onClose} style={{
              marginTop: 20, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, padding: "10px 20px", color: "#fff", fontSize: 12,
              fontFamily: "'DM Mono',monospace", cursor: "pointer",
            }}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── SECTIONS ──────────────────────────────────────────────────────────────────

function Home({ setPage }) {
  return (
    <div style={{ maxWidth: 520, margin: "0 auto", paddingTop: 40 }}>
      <div style={{ fontSize: 11, letterSpacing: 5, color: "#ffffff44", marginBottom: 8, textTransform: "uppercase" }}>Free Trading Reference</div>
      <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 56, lineHeight: 1, margin: 0, color: "#fff", letterSpacing: 2 }}>
        Chart<br /><span style={{ color: "#00e5ff" }}>Patterns</span><br />&amp; Candles
      </h1>
      <p style={{ color: "#ffffff88", fontSize: 13, lineHeight: 1.8, marginTop: 20, marginBottom: 32 }}>
        A clean, no-fluff reference for reading price action. Built for traders who learn by studying structure — not chasing tips.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          { label: "Candlestick Patterns", sub: "Single · Two · Three candle signals", page: "Candlesticks", accent: "#00e5ff" },
          { label: "Chart Patterns", sub: "Bullish · Bearish · Neutral setups", page: "Chart Patterns", accent: "#ff6b35" },
          { label: "Glossary", sub: "Key trading terms defined", page: "Glossary", accent: "#b14fff" },
          { label: "Pro Access", sub: "Advanced tricks · Entry rules · Trade plans", page: "Pro", accent: "#ffd700" },
        ].map(item => (
          <button key={item.page} onClick={() => setPage(item.page)} style={{
            background: item.page === "Pro" ? "rgba(255,215,0,0.05)" : "rgba(255,255,255,0.03)",
            border: `1px solid ${item.page === "Pro" ? "rgba(255,215,0,0.2)" : "rgba(255,255,255,0.08)"}`,
            borderRadius: 12, padding: "16px 20px", cursor: "pointer", textAlign: "left",
            display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = item.accent + "66"; e.currentTarget.style.background = item.accent + "11"; }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = item.page === "Pro" ? "rgba(255,215,0,0.2)" : "rgba(255,255,255,0.08)";
              e.currentTarget.style.background = item.page === "Pro" ? "rgba(255,215,0,0.05)" : "rgba(255,255,255,0.03)";
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{item.label}</span>
                {item.page === "Pro" && <span style={{ background: "#ffd700", color: "#000", fontSize: 9, fontWeight: 800, padding: "2px 6px", borderRadius: 4, letterSpacing: 1 }}>PRO</span>}
              </div>
              <div style={{ color: "#ffffff55", fontSize: 11, letterSpacing: 1, marginTop: 3 }}>{item.sub}</div>
            </div>
            <div style={{ color: item.accent, fontSize: 18 }}>→</div>
          </button>
        ))}
      </div>
      <div style={{ marginTop: 40, padding: "18px", background: "rgba(255,235,59,0.04)", border: "1px solid rgba(255,235,59,0.12)", borderRadius: 12 }}>
        <div style={{ color: "#ffeb3b", fontSize: 10, letterSpacing: 2, marginBottom: 6, textTransform: "uppercase" }}>Note</div>
        <div style={{ color: "#ffffff55", fontSize: 12, lineHeight: 1.7 }}>
          Patterns are tools, not guarantees. Always confirm with volume, context, and a defined risk plan before entering any trade.
        </div>
      </div>
    </div>
  );
}

function Candlesticks() {
  const [activeCat, setActiveCat] = useState(0);
  const [selected, setSelected] = useState(null);
  const cat = candlePatterns[activeCat];
  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, letterSpacing: 2, margin: "0 0 20px", color: "#fff" }}>Candlestick Patterns</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {candlePatterns.map((c, i) => (
          <button key={i} onClick={() => { setActiveCat(i); setSelected(null); }} style={{
            background: activeCat === i ? c.accent + "22" : "transparent",
            border: `1px solid ${activeCat === i ? c.accent : "rgba(255,255,255,0.1)"}`,
            borderRadius: 8, padding: "6px 14px", color: activeCat === i ? c.accent : "#ffffff55",
            fontSize: 11, letterSpacing: 1, cursor: "pointer", fontFamily: "'DM Mono',monospace", transition: "all 0.2s",
          }}>{c.category}</button>
        ))}
      </div>
      {selected
        ? <div style={{ background: cat.accent + "11", border: `1px solid ${cat.accent}33`, borderRadius: 10, padding: "14px 16px", marginBottom: 16 }}>
          <div style={{ color: cat.accent, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{selected.name}</div>
          <div style={{ color: "#ffffffcc", fontSize: 13, lineHeight: 1.7 }}>{selected.meaning}</div>
        </div>
        : <div style={{ border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 10, padding: "12px 16px", marginBottom: 16, color: "#ffffff33", fontSize: 12 }}>
          Tap a pattern to see what it means →
        </div>
      }
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
        {cat.items.map(p => (
          <div key={p.name} onClick={() => setSelected(selected?.name === p.name ? null : p)}
            style={{
              background: selected?.name === p.name ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${selected?.name === p.name ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.06)"}`,
              borderRadius: 12, padding: 14, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, transition: "all 0.2s",
            }}>
            <div style={{ display: "flex", gap: 5, alignItems: "center", height: 90 }}>
              {p.candles.map((c, i) => <Candle key={i} {...c} width={p.candles.length > 2 ? 20 : 26} />)}
            </div>
            <div style={{ color: "#fff", fontSize: 11, textAlign: "center", fontWeight: 600 }}>{p.name}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16, color: "#ffffff22", fontSize: 10, letterSpacing: 2, textAlign: "center", textTransform: "uppercase" }}>
        Green = Bullish · Red = Bearish · Yellow = Neutral
      </div>
    </div>
  );
}

function ChartPatterns() {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, letterSpacing: 2, margin: "0 0 20px", color: "#fff" }}>Chart Patterns</h2>
      {chartPatterns.map(group => (
        <div key={group.label} style={{ marginBottom: 32 }}>
          <div style={{ color: group.accent, fontSize: 10, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>── {group.label}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {group.items.map(p => (
              <div key={p.name} onClick={() => setSelected(selected?.name === p.name ? null : p)}
                style={{
                  background: selected?.name === p.name ? group.accent + "11" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${selected?.name === p.name ? group.accent + "44" : "rgba(255,255,255,0.06)"}`,
                  borderRadius: 10, padding: "12px 16px", cursor: "pointer", transition: "all 0.2s",
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                  <div style={{ color: selected?.name === p.name ? group.accent : "#ffffff33", fontSize: 14 }}>{selected?.name === p.name ? "−" : "+"}</div>
                </div>
                {selected?.name === p.name && (
                  <div style={{ color: "#ffffffaa", fontSize: 12, lineHeight: 1.7, marginTop: 8, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 8 }}>{p.meaning}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Glossary() {
  const [search, setSearch] = useState("");
  const filtered = glossary.filter(g => g.term.toLowerCase().includes(search.toLowerCase()) || g.def.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, letterSpacing: 2, margin: "0 0 16px", color: "#fff" }}>Glossary</h2>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search terms..."
        style={{
          width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 13,
          fontFamily: "'DM Mono',monospace", outline: "none", marginBottom: 16, boxSizing: "border-box",
        }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map(g => (
          <div key={g.term} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 10, padding: "14px 16px" }}>
            <div style={{ color: "#00e5ff", fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 5 }}>{g.term}</div>
            <div style={{ color: "#ffffffaa", fontSize: 12, lineHeight: 1.7 }}>{g.def}</div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ color: "#ffffff33", fontSize: 13, textAlign: "center", padding: 20 }}>No results found.</div>}
      </div>
    </div>
  );
}

function Pro() {
  const [showModal, setShowModal] = useState(false);
  const [open, setOpen] = useState(null);

  return (
    <div>
      {showModal && <PaywallModal onClose={() => setShowModal(false)} />}

      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, rgba(255,215,0,0.08) 0%, rgba(255,215,0,0.02) 100%)",
        border: "1px solid rgba(255,215,0,0.2)", borderRadius: 16, padding: "28px 24px", marginBottom: 28,
      }}>
        <div style={{ fontSize: 10, letterSpacing: 4, color: "#ffd700", textTransform: "uppercase", marginBottom: 6 }}>Chartbase Pro</div>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 40, color: "#fff", letterSpacing: 2, lineHeight: 1, marginBottom: 12 }}>
          The Professional<br />Layer
        </div>
        <div style={{ color: "#ffffff77", fontSize: 13, lineHeight: 1.8, marginBottom: 20 }}>
          Everything in the free tier gets you pattern recognition. Pro gets you the rules behind execution — entry timing, risk placement, volume reading, and the mistakes that cost most traders money.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <button onClick={() => setShowModal(true)} style={{
            background: "#ffd700", border: "none", borderRadius: 8, padding: "12px 24px",
            color: "#000", fontSize: 13, fontWeight: 800, fontFamily: "'DM Mono',monospace",
            cursor: "pointer", letterSpacing: 1,
          }}>GET PRO — 4.99 / month →</button>
          <div style={{ color: "#ffffff33", fontSize: 11 }}>Cancel anytime</div>
        </div>
      </div>

      {/* Blurred preview sections */}
      <div style={{ marginBottom: 12, color: "#ffffff55", fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>
        What's inside — tap to preview
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {proContent.map((section, i) => {
          const isOpen = open === i;
          return (
            <div key={i} style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 12, overflow: "hidden", transition: "all 0.2s",
            }}>
              <div onClick={() => setOpen(isOpen ? null : i)} style={{
                padding: "16px 18px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 18 }}>{section.icon}</span>
                  <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{section.title}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ background: "rgba(255,215,0,0.1)", border: "1px solid rgba(255,215,0,0.2)", borderRadius: 4, padding: "2px 7px", color: "#ffd700", fontSize: 9, letterSpacing: 1 }}>PRO</span>
                  <span style={{ color: "#ffffff44", fontSize: 14 }}>{isOpen ? "−" : "+"}</span>
                </div>
              </div>

              {isOpen && (
                <div style={{ position: "relative" }}>
                  {/* First item visible */}
                  <div style={{ padding: "0 18px 14px" }}>
                    <div style={{ background: "rgba(255,215,0,0.05)", border: "1px solid rgba(255,215,0,0.1)", borderRadius: 8, padding: "12px 14px" }}>
                      <div style={{ color: "#ffd700", fontSize: 11, fontWeight: 700, marginBottom: 5 }}>{section.content[0].label}</div>
                      <div style={{ color: "#ffffffaa", fontSize: 12, lineHeight: 1.7 }}>{section.content[0].text}</div>
                    </div>
                  </div>

                  {/* Rest blurred */}
                  <div style={{ position: "relative", padding: "0 18px 18px" }}>
                    <div style={{ filter: "blur(4px)", pointerEvents: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                      {section.content.slice(1).map((item, j) => (
                        <div key={j} style={{ background: "rgba(255,215,0,0.04)", border: "1px solid rgba(255,215,0,0.08)", borderRadius: 8, padding: "12px 14px" }}>
                          <div style={{ color: "#ffd700", fontSize: 11, fontWeight: 700, marginBottom: 5 }}>{item.label}</div>
                          <div style={{ color: "#ffffffaa", fontSize: 12, lineHeight: 1.7 }}>{item.text}</div>
                        </div>
                      ))}
                    </div>
                    {/* Unlock overlay */}
                    <div style={{
                      position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                      alignItems: "center", justifyContent: "center", gap: 10,
                    }}>
                      <div style={{ fontSize: 22 }}>🔒</div>
                      <div style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>{section.content.length - 1} more rules locked</div>
                      <button onClick={() => setShowModal(true)} style={{
                        background: "#ffd700", border: "none", borderRadius: 8, padding: "8px 18px",
                        color: "#000", fontSize: 11, fontWeight: 800, fontFamily: "'DM Mono',monospace", cursor: "pointer",
                      }}>Unlock Pro →</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("Home");

  const renderPage = () => {
    if (page === "Home") return <Home setPage={setPage} />;
    if (page === "Candlesticks") return <Candlesticks />;
    if (page === "Chart Patterns") return <ChartPatterns />;
    if (page === "Glossary") return <Glossary />;
    if (page === "Pro") return <Pro />;
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#080c18", fontFamily: "'DM Mono',monospace", color: "#fff",
      backgroundImage: "radial-gradient(ellipse at 15% 0%, #0d1f3c 0%, transparent 55%), radial-gradient(ellipse at 85% 100%, #1a0d2e 0%, transparent 55%)",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Bebas+Neue&display=swap" rel="stylesheet" />

      <nav style={{
        position: "sticky", top: 0, zIndex: 99, background: "rgba(8,12,24,0.92)",
        backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 20px", display: "flex", alignItems: "center", gap: 4, height: 52, overflowX: "auto",
      }}>
        <button onClick={() => setPage("Home")} style={{
          fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, letterSpacing: 2,
          color: "#00e5ff", background: "none", border: "none", cursor: "pointer", marginRight: 8, padding: 0, whiteSpace: "nowrap",
        }}>CHARTBASE</button>
        {NAV.filter(n => n !== "Home").map(n => (
          <button key={n} onClick={() => setPage(n)} style={{
            background: "none", border: "none",
            color: n === "Pro" ? (page === "Pro" ? "#ffd700" : "#ffd70077") : (page === n ? "#fff" : "#ffffff44"),
            fontSize: 10, letterSpacing: 1.5, cursor: "pointer", fontFamily: "'DM Mono',monospace",
            padding: "4px 8px", textTransform: "uppercase", transition: "color 0.2s", whiteSpace: "nowrap",
            borderBottom: page === n ? `1px solid ${n === "Pro" ? "#ffd700" : "#00e5ff"}` : "1px solid transparent",
          }}>{n}{n === "Pro" ? " ★" : ""}</button>
        ))}
      </nav>

      <div style={{ maxWidth: 580, margin: "0 auto", padding: "28px 20px 60px" }}>
        {renderPage()}
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "20px", textAlign: "center", color: "#ffffff22", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
        Chartbase · Free Trading Reference · Not Financial Advice
      </div>
    </div>
  );
}
