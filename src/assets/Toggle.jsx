import React, { useState } from 'react'

const Toggle = () => {
    const [event, setEvent] = useState(false)
    function invisible() {
        setEvent(!event)
    }
  return (
    <div>
        {event && <h2>Seeing me isn't compulsory.</h2>}
        <button onClick={invisible}>
            Show
        </button>
    </div>
  )
}

export default Toggle