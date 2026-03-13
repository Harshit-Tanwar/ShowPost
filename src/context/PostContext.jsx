import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const PostContext = createContext();
export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const postAtPage = 6;
  useEffect(() => {
    setTimeout(() => {
      axios.get("https://jsonplaceholder.typicode.com/posts").then((res) => {
        setPosts(res.data);
        setLoading(false);
      });
    }, 5000);
  }, []);
  const removePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };
  return (
    <PostContext.Provider
      value={{
        posts,
        currentPage,
        loading,
        setCurrentPage,
        postAtPage,
        removePost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};
