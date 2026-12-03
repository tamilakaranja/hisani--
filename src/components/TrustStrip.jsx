const items = [
  "Verified charities only",
  "Give with M-Pesa",
  "See proof of impact",
  "Made in Kenya",
];

export default function TrustStrip() {
  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}