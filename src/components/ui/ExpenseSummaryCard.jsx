export default function ExpenseSummaryCard({
  label,
  amount,
  icon: Icon,
  colorClass,
  iconColor,
}) {
  return (
    <div
      className={`${colorClass ? colorClass : "bg-amber-200"} flex p-4 sm:p-5 rounded-xl items-end justify-between cursor-pointer card-hover`}
    >
      <div className="col gap-6 sm:gap-10 md:gap-12 min-w-0">
        <p className="text-xs sm:text-sm text-zinc-600 mb-1">{label}</p>
        <p className="text-xl sm:text-2xl font-bold text-zinc-900 truncate">
          {amount}
        </p>
      </div>

      <div className="p-2 rounded-full bg-white shrink-0">
        <Icon size={20} className={`${iconColor}`} />
      </div>
    </div>
  );
}
