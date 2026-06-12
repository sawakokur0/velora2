import { useState } from "react";

export default function TransferCalculator() {
  const [amount, setAmount] = useState(1000);

  const rate = 0.92;
  const fee = 5;

  const received =
    amount * rate - fee;

  return (
    <div
      className="glass"
      style={{
        padding: "40px",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          marginBottom: "30px",
        }}
      >
        Transfer Calculator
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "25px",
        }}
      >
        <div>
          <label>You Send</label>

          <input
            type="number"
            value={amount}
            onChange={(e) =>
              setAmount(Number(e.target.value))
            }
            style={{
              width: "100%",
              marginTop: "10px",
              padding: "16px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,.1)",
              background: "#182235",
              color: "white",
            }}
          />
        </div>

        <div>
          <label>Recipient Gets</label>

          <div
            className="glass"
            style={{
              padding: "18px",
              marginTop: "10px",
            }}
          >
            €{received.toFixed(2)}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          color: "var(--muted)",
        }}
      >
        <span>
          Exchange Rate: 1 USD = 0.92 EUR
        </span>

        <span>
          Transfer Fee: ${fee}
        </span>

        <span>
          Estimated Arrival: 2 minutes
        </span>
      </div>

      <button
        className="btn btn-primary"
        style={{
          marginTop: "30px",
          width: "100%",
        }}
      >
        Continue Transfer
      </button>
    </div>
  );
}