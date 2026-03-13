import React, { useContext } from 'react'
import { PostContext } from '../context/PostContext';

const Pagination = () => {
      const {posts , setCurrentPage , postAtPage} = useContext(PostContext);
      const pages = [];
      for(let i = 1; i<=Math.ceil(posts.length /postAtPage); i++){
        pages.push(i);
      }
  return (
    <div className='page'>
        {pages.map((page)=> (
            <button className='btn' key={page} onClick={()=> setCurrentPage(page)}>
                {page}
            </button>
        ))}
    </div>
  )
}

export default Pagination