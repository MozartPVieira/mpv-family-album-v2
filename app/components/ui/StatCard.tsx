type StatCardProps = {
  title: string;
  value: number | string;
  icon: string;
};

export default function StatCard({
  title,
  value,
  icon,
}: StatCardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-gray-600 font-medium">
          {title}
        </span>

        <span className="text-2xl">
          {icon}
        </span>
      </div>

      <div className="mt-6 text-4xl font-bold">
        {value}
      </div>
    </div>
  );
}