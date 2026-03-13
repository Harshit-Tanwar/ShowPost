import React, { useContext } from 'react'
import { PostContext } from '../context/PostContext'
import Card from './Card'
const List = () => {
    const {posts , currentPage , postAtPage} = useContext(PostContext);
    const indexofLast = currentPage * postAtPage;
    const indexOfFirst = indexofLast  - postAtPage;

    const currentPosts = posts.slice(indexOfFirst , indexofLast);
    console.log(currentPosts);
  return (
    <div className='grid'>
        {currentPosts.map((post) => (
          <Card  key={post.id} post={post}/>
        ))}
    </div>
  )
}

export default List