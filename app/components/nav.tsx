import Link from "next/link";

export function Nav() {
  return (
    <header className="top-nav rise-in">
      <Link
        className="text-xl font-extrabold tracking-tight text-[#03c75a]"
        href="/"
      >
        CUBE NOTE
      </Link>
      <nav className="nav-tabs">
        <Link className="tab" href="/blog">
          글 목록
        </Link>
        <Link className="tab" href="/work">
          작업
        </Link>
        <Link className="tab" href="/about">
          소개
        </Link>
      </nav>
    </header>
  );
}
