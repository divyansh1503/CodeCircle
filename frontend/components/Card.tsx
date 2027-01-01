type CardProps = {
  title: string;
  description: string;
};

export default function Card({ title, description }: CardProps) {
  return (
    <div className="rounded border border-gray-300 bg-gray-100 p-5">
      <div className="mb-4 h-24 rounded bg-gray-200" />
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-700">{description}</p>
      <button className="mt-4 rounded bg-gray-400 px-4 py-2 text-sm font-semibold text-gray-900">
        Review
      </button>
    </div>
  );
}