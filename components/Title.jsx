export default function SectionTitle({ title }) {
  return (
    <div className="flex items-center gap-3">
      {/* Accent bar */}
      <span className="h-6 w-1 rounded bg-purple-600" />

      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-950">
        {title}
      </h2>
    </div>
  );
}
