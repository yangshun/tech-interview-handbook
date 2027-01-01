import Link from 'next/link';
import logo from '../../images/logo.svg';

export default function LogoLink() {
  return (
    <Link className="flex shrink-0 items-center gap-2.5" href="/">
      <img
        className="dark:drop-shadow-[1px_1px_0_rgb(255_255_255/50%)]"
        src={logo.src}
        alt=""
        width={38}
        height={38}
      />
      <span className="leading-tight tracking-[-0.03em]">
        <span className="block font-[750]">Grind 75</span>
        <span className="block text-xs font-medium tracking-[-0.01em] whitespace-nowrap text-muted max-[374px]:hidden">
          by the author of Blind 75
        </span>
      </span>
    </Link>
  );
}
