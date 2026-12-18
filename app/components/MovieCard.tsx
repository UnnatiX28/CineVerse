
type MovieCardProps = {
  title: string;
  year: string;
  genre: string;
  rating: number;
  color: string;
};

export default function MovieCard({
  title,
  year,
  genre,
  rating,
  color,
}: MovieCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-2 hover:border-violet-500/50">

      <div
        className={`flex h-64 items-center justify-center bg-gradient-to-br ${color}`}
      >
        <span className="text-5xl font-bold text-white/20">
          {title.charAt(0)}
        </span>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-gray-400">{year}</span>

          <span className="text-sm text-yellow-400">
            ★ {rating}
          </span>
        </div>

        <h4 className="text-lg font-semibold">{title}</h4>

        <p className="mt-1 text-sm text-gray-400">{genre}</p>
      </div>
    </div>
  );
}
