import React from 'react'
import { useState } from 'react'

export default function LikeButton() {
    const [liked, setliked] = useState(false)
    const [count, setCount] = useState(0)
    
    const handleLike = () => {
        if (liked) {
            setliked(false)
            setCount(count - 1)
        } else {
            setliked(true)
            setCount(count + 1)
        }
    }
  return (
    <div>
          <h1>Like Button</h1>
          <button onClick={handleLike}>
              {liked ? '👍Liked' : '👍Like'}
          </button>
    </div>
  )
}
