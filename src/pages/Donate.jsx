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
      <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <Navbar />

      <main className="mx-auto max-w-xl px-4 py-8">
        <h1 className="font-serif text-4xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
          Donate
        </h1>
        <p className="mt-2 text-[#3E4B5C] dark:text-[#9FB5AB]">
          You are giving to:{" "}
          <span className="font-bold text-[#0b1325] dark:text-[#E9F1EC]">
            {campaign}
          </span>
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 rounded-3xl border border-[#C4DACE] bg-white p-7 dark:border-[#1B2840] dark:bg-[#0b1325]"
        >
                  {/* amount buttons */}
          <div>
            <p className="text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]">
              Choose an amount
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {amounts.map((a) => (
                <button
                  type="button"
                  key={a}
                  aria-pressed={amount === a}
                  onClick={() => setAmount(a)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
                    amount === a
                      ? "border-[#f2b53a] bg-[#f2b53a] text-[#0b1325]"
                      : "border-[#C4DACE] text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#1B2840] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
                  }`}
                >
                  KES {a.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          {/* custom amount */}
          <div className="mt-5">
            <label
              htmlFor="amount"
              className="block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]"
            >
              Amount (KES)
            </label>
            <input
              id="amount"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              required
              className="mt-2 h-12 w-full rounded-2xl border border-[#C4DACE] bg-white px-4 text-base text-[#0b1325] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b53a] dark:border-[#1B2840] dark:bg-[#060d1c] dark:text-[#E9F1EC]"
            />
          </div> 
          {/* phone number */}
          <div className="mt-5">
            <label
              htmlFor="phone"
              className="block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]"
            >
              M-Pesa phone number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="07XX XXX XXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="mt-2 h-12 w-full rounded-2xl border border-[#C4DACE] bg-white px-4 text-base text-[#0b1325] placeholder-gray-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b53a] dark:border-[#1B2840] dark:bg-[#060d1c] dark:text-[#E9F1EC]"
            />
          </div>

          {/* anonymous */}
          <label className="mt-5 flex cursor-pointer items-center gap-3 text-[#0b1325] dark:text-[#E9F1EC]">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="h-5 w-5 accent-[#f2b53a]"
            />
            Donate anonymously
          </label>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-[#f2b53a] px-6 py-3.5 text-base font-bold text-[#0b1325] hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Donate KES {Number(amount).toLocaleString()} with M-Pesa
          </button>

          <p className="mt-4 text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
            You will get a prompt on your phone to enter your M-Pesa PIN.
            Nothing is taken until you confirm.
          </p>

          {status && (
            <p
              role="status"
              className="mt-3 text-sm font-bold text-green-700 dark:text-green-400"
            >
              {status}
            </p>
          )}
        
        </form>
      </main>
    </div>
  );
}