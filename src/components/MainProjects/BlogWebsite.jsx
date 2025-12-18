import React, { useState, useEffect } from "react";

const BlogWebsite = () => {
  const [posts, setPosts] = useState(() => {
    return JSON.parse(localStorage.getItem("posts")) || [];
  });
  const [title, setTitle] = useState("");

  useEffect(() => {
    document.title = posts.length ? posts[posts.length - 1].title : "Blog Website";
  }, [posts]);

  const addPost = () => {
    if (!title.trim()) return;
    const newPosts = [...posts, { title }];
    setPosts(newPosts);
    localStorage.setItem("posts", JSON.stringify(newPosts));
    setTitle("");
  };

  return (
    <div className="project">
      <h3>Main Project 1: Personal Blog Website</h3>
      <input
        type="text"
        placeholder="New post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addPost}>Add Post</button>
      <ul>
        {posts.map((p, i) => (
          <li key={i}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default BlogWebsite;
