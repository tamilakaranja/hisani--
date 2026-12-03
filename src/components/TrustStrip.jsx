const items = [
  "Verified charities only",
  "Give with M-Pesa",
  "See proof of impact",
  "Made in Kenya",
];

export default function TrustStrip() {
  return (
    <section className="bg-forest text-white">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-4 py-4 text-sm font-bold">
        {items.map((item) => (
          <li 
          key={item} className="lg:after:ml-10 lg:after:text-gold lg:after:content-['~'] lg:last:after:hidden"
          >{item} </li>
        ))}
      </ul>
    </section>
  );
}