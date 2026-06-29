import { useState } from "react";

const INITIAL_FROM_CURRENCY = "USD";
const INITIAL_TO_CURRENCY = "EUR";

const fallbackCurrencies = [
  "USD",
  "EUR",
  "PHP",
  "JPY",
  "GBP",
  "AUD",
  "CAD",
  "CHF",
  "CNY",
  "SGD",
  "HKD",
  "NZD",
  "KRW",
  "INR",
  "MXN",
  "AED",
  "SAR",
  "QAR",
  "KWD",
  "EGP",
];

const currencyLabels = {
  USD: "United States Dollar",
  EUR: "Euro",
  PHP: "Philippine Peso",
  JPY: "Japanese Yen",
  GBP: "British Pound",
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar",
  CHF: "Swiss Franc",
  CNY: "Chinese Yuan",
  SGD: "Singapore Dollar",
  HKD: "Hong Kong Dollar",
  NZD: "New Zealand Dollar",
  KRW: "South Korean Won",
  INR: "Indian Rupee",
  MXN: "Mexican Peso",
  AED: "United Arab Emirates Dirham",
  SAR: "Saudi Riyal",
  QAR: "Qatari Riyal",
  KWD: "Kuwaiti Dinar",
  EGP: "Egyptian Pound",
};

const popularPairs = [
  { from: "USD", to: "EUR" },
  { from: "USD", to: "PHP" },
  { from: "USD", to: "AED" },
  { from: "USD", to: "SAR" },
  { from: "EUR", to: "GBP" },
  { from: "USD", to: "JPY" },
  { from: "GBP", to: "USD" },
];

export default function App() {
  const [currencies] = useState(fallbackCurrencies);
  const [fromCurrency, setFromCurrency] = useState(INITIAL_FROM_CURRENCY);
  const [toCurrency, setToCurrency] = useState(INITIAL_TO_CURRENCY);
  const [amount, setAmount] = useState("1");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState(
    "Ready to convert",
  );

  const localUsdRates = {
    USD: 1,
    EUR: 1.15,
    PHP: 0.0169,
    JPY: 0.00624,
    GBP: 1.33,
    AUD: 0.7,
    CAD: 0.72,
    CHF: 1.26,
    CNY: 0.148,
    SGD: 0.776,
    HKD: 0.128,
    NZD: 0.58,
    KRW: 0.00068,
    INR: 0.0105,
    MXN: 0.0567,
    AED: 0.272,
    SAR: 0.267,
    QAR: 0.274,
    KWD: 3.26,
    EGP: 0.032,
  };

  const displayCurrency = (code) => {
    const label = currencyLabels[code];
    return label ? `${code} — ${label}` : code;
  };

  const convert = () => {
    const amountNumber = parseFloat(amount);
    if (!amount || Number.isNaN(amountNumber) || amountNumber <= 0) {
      setError("Please enter a valid amount greater than zero.");
      setResult(null);
      return;
    }

    setError("");
    setLoading(true);
    setInfoMessage("Using local exchange rates for conversion. Rates may not be up-to-date.");

    const fromRate = localUsdRates[fromCurrency] ?? 1;
    const toRate = localUsdRates[toCurrency] ?? 1;
    const convertedValue = amountNumber * (fromRate / toRate);

    setResult(convertedValue);
    setError("");
    setInfoMessage("Conversion completed using local rates. Rates may not be up-to-date.");
    setLoading(false);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult(null);
    setError("");
    setInfoMessage("Currencies swapped. Press Convert.");
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background:
        "radial-gradient(circle at top left, #8b5cf6 0%, transparent 35%), radial-gradient(circle at bottom right, #22c55e 0%, transparent 25%), #0f172a",
      padding: "1rem",
      color: "#f8fafc",
    },
    card: {
      width: "100%",
      maxWidth: 520,
      background: "rgba(15, 23, 42, 0.96)",
      borderRadius: 28,
      boxShadow: "0 30px 70px rgba(15,23,42,0.35)",
      padding: "32px",
      border: "1px solid rgba(255,255,255,0.08)",
    },
    title: {
      marginBottom: 16,
      fontSize: 30,
      fontWeight: 800,
      textAlign: "center",
      letterSpacing: "-0.02em",
    },
    subtitle: {
      textAlign: "center",
      marginBottom: 28,
      fontSize: 15,
      color: "#cbd5e1",
      lineHeight: 1.6,
    },
    split: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16,
      marginBottom: 20,
    },
    input: {
      width: "100%",
      padding: "14px 16px",
      borderRadius: 16,
      border: "1px solid rgba(148,163,184,0.2)",
      marginBottom: 16,
      fontSize: 16,
      background: "rgba(255,255,255,0.05)",
      color: "#f8fafc",
    },
    fieldset: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
    },
    select: {
      width: "100%",
      padding: "14px 16px",
      paddingRight: "42px",
      borderRadius: 16,
      border: "1px solid rgba(148,163,184,0.2)",
      fontSize: 15,
      background: "rgba(15, 23, 42, 0.96)",
      color: "#f8fafc",
      WebkitAppearance: "none",
      MozAppearance: "none",
      appearance: "none",
      backgroundImage:
        "linear-gradient(45deg, transparent 50%, #94a3b8 50%), linear-gradient(135deg, #94a3b8 50%, transparent 50%)",
      backgroundPosition:
        "calc(100% - 18px) calc(50% - 2px), calc(100% - 14px) calc(50% - 2px)",
      backgroundRepeat: "no-repeat",
      backgroundSize: "6px 6px",
    },
    button: {
      width: "100%",
      padding: "14px 16px",
      borderRadius: 16,
      border: "none",
      color: "#0f172a",
      background: "#facc15",
      cursor: loading ? "not-allowed" : "pointer",
      opacity: loading ? 0.75 : 1,
      fontSize: 16,
      fontWeight: 700,
      marginTop: 8,
    },
    swapButton: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: 14,
      border: "1px solid rgba(148,163,184,0.24)",
      background: "rgba(255,255,255,0.1)",
      color: "#f8fafc",
      cursor: "pointer",
      marginBottom: 16,
      fontSize: 14,
      fontWeight: 600,
    },
    popularGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: 10,
      justifyContent: "center",
      marginBottom: 22,
    },
    popularButton: {
      padding: "10px 14px",
      borderRadius: 14,
      border: "1px solid rgba(255,255,255,0.15)",
      background: "rgba(255,255,255,0.08)",
      color: "#e2e8f0",
      cursor: "pointer",
      fontSize: 13,
      fontWeight: 600,
    },
    resultCard: {
      marginTop: 24,
      padding: "18px 20px",
      borderRadius: 20,
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(148,163,184,0.15)",
      textAlign: "center",
    },
    resultText: {
      fontSize: 22,
      fontWeight: 700,
      color: "#f8fafc",
      margin: 0,
    },
    info: {
      marginTop: 18,
      fontSize: 14,
      color: "#94a3b8",
      textAlign: "center",
      lineHeight: 1.6,
    },
    error: {
      marginTop: 18,
      fontSize: 14,
      color: "#fb7185",
      textAlign: "center",
      lineHeight: 1.6,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Global Money Converter</h1>
        <p style={styles.subtitle}>
          Convert between major currencies with live exchange rates. Choose a
          pair, enter an amount, and press Convert.
        </p>

        <div style={styles.popularGrid}>
          {popularPairs.map((pair) => (
            <button
              key={`${pair.from}-${pair.to}`}
              type="button"
              onClick={() => {
                setFromCurrency(pair.from);
                setToCurrency(pair.to);
                setResult(null);
                setError("");
                setInfoMessage(`Selected ${pair.from} → ${pair.to}`);
              }}
              style={styles.popularButton}
            >
              {pair.from} → {pair.to}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={swapCurrencies}
          style={styles.swapButton}
        >
          Swap currencies
        </button>

        <div style={styles.split}>
          <fieldset style={styles.fieldset}>
            <label
              htmlFor="fromCurrency"
              style={{ color: "#cbd5e1", fontWeight: 600 }}
            >
              From
            </label>
            <select
              id="fromCurrency"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              style={styles.select}
            >
              {currencies.map((cur) => (
                <option
                  key={cur}
                  value={cur}
                  style={{ background: "#0f172a", color: "#f8fafc" }}
                >
                  {displayCurrency(cur)}
                </option>
              ))}
            </select>
          </fieldset>

          <fieldset style={styles.fieldset}>
            <label
              htmlFor="toCurrency"
              style={{ color: "#cbd5e1", fontWeight: 600 }}
            >
              To
            </label>
            <select
              id="toCurrency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              style={styles.select}
            >
              {currencies.map((cur) => (
                <option
                  key={cur}
                  value={cur}
                  style={{ background: "#0f172a", color: "#f8fafc" }}
                >
                  {displayCurrency(cur)}
                </option>
              ))}
            </select>
          </fieldset>
        </div>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount to convert"
          style={styles.input}
        />

        <button onClick={convert} disabled={loading} style={styles.button}>
          {loading ? "Converting..." : "Convert now"}
        </button>

        {result !== null && !error && (
          <div style={styles.resultCard}>
            <p style={styles.resultText}>
              {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
            </p>
            <p style={styles.info}>{infoMessage}</p>
          </div>
        )}

        {error && <p style={styles.error}>{error}</p>}

        {!loading && !result && !error && (
          <p style={styles.info}>{infoMessage}</p>
        )}

        <p
          style={{
            marginTop: 22,
            fontSize: 13,
            color: "#94a3b8",
            textAlign: "center",
          }}
        >
          Developed by Allen Jefferson Orcino
        </p>
      </div>
    </div>
  );
}
