import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const amounts = [100, 500, 1000, 5000];

export default function Donate() {
  const [params] = useSearchParams();
  const campaign = params.get("campaign") || "Hisani";

  const [amount, setAmount] = useState(500);
  const [phone, setPhone] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // M-Pesa will be connected here in a later step
    setStatus("M-Pesa payment will be connected next.");
  };

  return (
    <div>
      <Navbar />

      <main>
        <h1>Donate</h1>
        <p>You are giving to: {campaign}</p>

        <form onSubmit={handleSubmit}>
          {/* amount buttons */}
          <div>
            <p>Choose an amount</p>
            {amounts.map((a) => (
              <button type="button" key={a} onClick={() => setAmount(a)}>
                KES {a}
              </button>
            ))}
          </div>

          {/* custom amount */}
          <div>
            <label htmlFor="amount">Amount (KES)</label>
            <input
              id="amount"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              required
            />
          </div>

          {/* phone number */}
          <div>
            <label htmlFor="phone">M-Pesa phone number</label>
            <input
              id="phone"
              type="tel"
              placeholder="07XX XXX XXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* anonymous */}
          <label>
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
            />
            Donate anonymously
          </label>

          <button type="submit">Donate KES {amount} with M-Pesa</button>

          <p>
            You will get a prompt on your phone to enter your M-Pesa PIN.
            Nothing is taken until you confirm.
          </p>

          {status && <p>{status}</p>}
        </form>
      </main>
    </div>
  );
}