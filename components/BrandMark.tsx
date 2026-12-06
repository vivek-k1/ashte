export default function BrandMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/federation-logo.png"
      alt="Ashtedu Mardani Akhada Federation of Bharat"
      className={`shrink-0 rounded-full bg-charcoal-800 object-contain p-0.5 ${className}`}
    />
  );
}
