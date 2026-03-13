import React, { useContext } from "react";
import { PostContext } from "../context/PostContext";
const Card = ({ post }) => {
  const { removePost } = useContext(PostContext);
  console.log(post);
  return (
    <div className="card">
      <button className="cancel" onClick={() => removePost(post.id)}>×</button>
      <h3 style={{ paddingBottom : '10px' , paddingTop : '10px'}}>{post.title}</h3>
      <p style={{ width : '60%'}}>{post.body}</p>
    </div>
  );
};

export default Card;
