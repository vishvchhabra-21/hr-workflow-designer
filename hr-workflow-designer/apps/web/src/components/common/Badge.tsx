import clsx from "clsx";

type Props = { value: string; tone?: "gray" | "green" | "yellow" | "red" };

export default function Badge({ value, tone = "gray" }: Props) {
  return (
    <span
      className={clsx(
        "rounded-full px-2 py-1 text-xs font-semibold",
        tone === "gray" && "bg-slate-200 text-slate-700",
        tone === "green" && "bg-emerald-100 text-emerald-700",
        tone === "yellow" && "bg-amber-100 text-amber-700",
        tone === "red" && "bg-red-100 text-red-700"
      )}
    >
      {value}
    </span>
  );
}