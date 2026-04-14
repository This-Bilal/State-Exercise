import React, { useState } from 'react'

const Counter = () => {
    const [Count, setCount] = useState(0)
    function increase() {
        setCount(Count + 1)
    }

    function decrease() {
        setCount(Count - 1)
    }
  return (
    <div>
        <h1>{Count}</h1>
        <button onClick={decrease}>Decrease</button>
        <button onClick={increase}>Increase</button>
    </div>
  )
}

export default Counter