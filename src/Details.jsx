import React, { useState } from 'react'

const Details = () => {
    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [age, setage] = useState()
    function named(n) {
        setname(n.target.value)
    }

    function emailed(e) {
        setemail(e.target.value)
    }

    function aged(a) {
        setage(a.target.value)
    }
  return (
    <div>
        <div>
            <h2>Name: {name}</h2>
            <input type="text" placeholder='Enter Your Name' onChange={named}/>
        </div>

        <div>
            <h2>Email: {email}</h2>
            <input type="text" placeholder='Enter Your Email' onChange={emailed}/>
        </div>

        <div>
            <h2>Age: {age}</h2>
            <input type="text" placeholder='Enter Your Age' onChange={aged}/>
        </div>

        
    </div>
  )
}

export default Details