function Posts() {
  const posts = [
    { id: 1, title: "Learning React", content: "React makes UI development easy and fun." },
    { id: 2, title: "React Router Tips", content: "React Router helps in building SPA navigation." },
    { id: 3, title: "Static Blog Concept", content: "A static blog has predefined pages without backend." },
  ];

  return (
    <div className="page">
      <h2>Blog Posts</h2>
      {posts.map((post) => (
        <div key={post.id} className="post">
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;
