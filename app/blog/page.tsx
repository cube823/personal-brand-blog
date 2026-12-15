import { Nav } from "@/app/components/nav";
import { CategoryFilter } from "@/app/components/category-filter";
import { posts } from "@/lib/posts";

export const metadata = {
  title: "Blog | CUBE NOTE",
  description: "DApp UX 분석, 빌드 로그, 온체인 학습 기록",
};

export default function BlogListPage() {
  const sorted = [...posts].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );

  return (
    <main className="page-shell min-h-screen py-8 md:py-14">
      <Nav />
      <div className="surface rise-in mb-6 p-7 md:mb-8 md:p-10">
        <p className="text-label">Archive</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#101828] md:text-5xl">
          모든 기록
        </h1>
      </div>
      <CategoryFilter posts={sorted} />
    </main>
  );
}
