const field = "mb-4 w-full rounded-2xl border-2 border-[#C4DACE] bg-[#F7FBF9] px-4 py-3 font-normal focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black";

const fileField = `${field} file:mr-3 file:rounded-full file:border-0 file:bg-[#A9CDBE] file:px-4 file:py-2 file:font-bold file:text-[#0b1325]`;

function VerificationFields() {
  return (
    <fieldset className="mb-4 flex flex-col gap-2 border-t-2 border-[#C4DACE] pt-4 dark:border-[#2A3A55]">
      <legend className="pr-3 text-xl font-extrabold">Verify your campaign</legend>

      <label htmlFor="fullName" className="font-bold">Organisation name</label>
      <input id="fullName" name="fullName" type="text" required className={field} />

      <label htmlFor="phone" className="font-bold">M-Pesa number for payouts</label>
      <input id="phone" name="phone" type="tel" placeholder="0712345678" required className={field} />

      <label htmlFor="reason" className="font-bold">Why are you submitting this campaign?</label>
      <textarea id="reason" name="reason" rows="3" required className={field} />

      <label htmlFor="social" className="font-bold">Social media link</label>
      <input id="social" name="social" type="url" placeholder="https://instagram.com/yourpage" required className={field} />

      <label htmlFor="proof" className="font-bold">Document proving your organisation exists (under 700KB)</label>
      <input id="proof" name="proof" type="file" accept="image/*,.pdf" required className={fileField} />

      <label htmlFor="photos" className="font-bold">Photos of your work (at least 10)</label>
      <input id="photos" name="photos" type="file" accept="image/*" multiple required className={fileField} />

      <label className="flex items-start gap-3 rounded-2xl bg-[#F7D98F] p-4 font-semibold text-[#0b1325]">
        <input type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-[#0b1325]" />
        I understand Hisani receives all donations and then sends them to me.
      </label>
    </fieldset>
  );
}

export default VerificationFields;