export default function Score({ label, value }: { label: string; value: number }) {
  return (
    <div className="score" aria-label={`${label}: ${value} out of 5`}>
      <span>{label}</span>
      <span className="dots" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= value ? "on" : ""} />)}
      </span>
    </div>
  );
}
