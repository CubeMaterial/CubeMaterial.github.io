import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>
        <Link href="/">처음으로</Link>
      </p>
    </section>
  );
}
