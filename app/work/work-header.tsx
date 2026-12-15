import Link from "next/link";

export function WorkHeader({ light = false }: { light?: boolean }) {
  return (
    <header className={`wk-head${light ? " is-light" : ""}`}>
      <Link className="wk-logo" href="/">
        cube<em>note</em>
      </Link>
      <nav>
        <Link href="/work" aria-current="page">Work</Link>
        <Link href="/blog">Blog</Link>
        <a href="https://github.com/cube823">GitHub</a>
      </nav>
    </header>
  );
}
