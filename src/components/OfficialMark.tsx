const MARK = {
  ivory: "brand/solstice-official-mark-ivory.svg",
  dark: "brand/solstice-official-mark-dark.svg",
  current: "brand/solstice-official-mark.svg",
} as const;

export function OfficialMark({
  size = 28,
  tone = "ivory",
  className,
}: {
  size?: number;
  tone?: keyof typeof MARK;
  className?: string;
}) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}${MARK[tone]}`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  );
}
