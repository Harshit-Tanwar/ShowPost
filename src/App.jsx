import React from 'react'
import Card from './components/Card'
import { PostProvider } from './context/PostContext'
import Home from './Home'

const App = () => {
  return (
    <PostProvider>
        <Home/>
    </PostProvider>
    
  )
}

export default App