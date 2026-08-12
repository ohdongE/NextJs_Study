export default function BlogPost({ params }) {
  return (
    <div>
      <h1>블로그 글: {params.slug}</h1>
      <p>URL에서 넘어온 slug 값을 그대로 보여주고 있습니다.</p>
    </div>
  );
}