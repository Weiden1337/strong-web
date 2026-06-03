export function PriceTag({ price, size = "lg" }: { price: string; size?: "md" | "lg" }) {
  return (
    <p className={`font-display font-bold text-cyan ${size === "lg" ? "text-3xl glow-text md:text-4xl" : "text-2xl md:text-3xl"}`}>{price}</p>
  );
}
