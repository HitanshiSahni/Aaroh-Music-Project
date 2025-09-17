export default function Ticker({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl glass">
      <div className="whitespace-nowrap py-2 px-4 text-sm text-neon-cyan">
        <span className="inline-block animate-ticker">{text} • {text} • {text} • {text}</span>
      </div>
    </div>
  );
}
