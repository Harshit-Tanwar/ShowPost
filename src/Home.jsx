import React, { useContext } from 'react'
import List from './components/List'
import { PostContext } from './context/PostContext'
import Pagination from './components/Pagination';

const Home = () => {
    const {loading} = useContext(PostContext);
    if(loading) 
        return  <h3>Loading</h3>
  return (
    <>
      <List/>
      <Pagination/>
    </>
  )
}

export default Home