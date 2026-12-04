export default function ListItemCard({
  title,
  subtitle,
  value,
  valueColor,
  src,
}) {
  return (
    <div className="flex items-center justify-between cursor-pointer bg-white p-4 hover:shadow-2xl hover:shadow-zinc-200/80 transition-all duration-100 ease-in rounded-xl">
      <div className="flex items-center space-x-3">
        <div className="size-9 bg-zinc-200 rounded-full overflow-clip text-zinc-500 text-xs center-item">
          {src ? (
            <img src={src} alt="profile-img" className="size-full" />
          ) : (
            "Avatar"
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-zinc-900">{title}</p>
          <p className="text-xs text-zinc-600">{subtitle}</p>
        </div>
      </div>

      <span className={`text-sm font-semibold ${valueColor}`}>{value}</span>
    </div>
  );
}
