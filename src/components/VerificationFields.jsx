function VerificationFields() {
  return (
    <fieldset>
      <legend>Verify your campaign</legend>

      <label htmlFor="fullName">Organisation name</label>
      <input id="fullName" name="fullName" type="text" required />

      <label htmlFor="phone">M-Pesa number for payouts</label>
      <input id="phone" name="phone" type="tel" placeholder="0712345678" required />

      <label htmlFor="reason">Why are you submitting this campaign?</label>
      <textarea id="reason" name="reason" rows="3" required />

      <label htmlFor="social">Social media link</label>
      <input id="social" name="social" type="url" placeholder="https://instagram.com/yourpage" required />

      <label htmlFor="proof">Document proving your organisation exists (under 700KB)</label>
      <input id="proof" name="proof" type="file" accept="image/*,.pdf" required />

      <label htmlFor="photos">Photos of your work (at least 10)</label>
      <input id="photos" name="photos" type="file" accept="image/*" multiple required />

      <label>
        <input type="checkbox" required />
        I understand Hisani receives all donations and then sends them to me.
      </label>
    </fieldset>
  );
}

export default VerificationFields;