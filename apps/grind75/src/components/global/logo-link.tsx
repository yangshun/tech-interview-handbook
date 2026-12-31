import Link from 'next/link';

export default function LogoLink({
  onClick,
}: Readonly<{
  onClick?: () => void;
}>) {
  return (
    <Link className="block sm:text-md" href="/" onClick={onClick}>
      <span className="font-semibold text-indigo-500">Grind 75</span>
      <div className="text-xs text-gray-700 font-medium -mt-1">
        by the author of Blind 75
      </div>
    </Link>
  );
}
