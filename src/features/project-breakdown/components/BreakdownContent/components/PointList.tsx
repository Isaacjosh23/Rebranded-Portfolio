type PointListProps = {
  points: readonly string[];
};

function PointList({ points }: PointListProps) {
  return (
    <ul className="flex flex-col gap-2">
      {points.map((point) => (
        <li key={point} className="flex gap-3">
          <span aria-hidden="true" className="text-accent font-mono">
            –
          </span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

export default PointList;
