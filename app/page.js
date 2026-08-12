import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>홈</h1>
      <Link href="/about">About으로 이동</Link>
      <br />
      <Link href="/blog/hello-world">블로그 글 보기</Link>
      <br />
      <Link href="/blog/test">test 글 보기</Link>
    </div>
  );
}