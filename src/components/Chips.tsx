export default function Chips({ items, label = "Technology stack" }: { items: string[]; label?: string }) {
  return (
    <div className="chips" aria-label={label}>
      {items.map((item) => (
        <span className="chip" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}
