import React, { useState } from 'react'
import Register from './Register'
import Login from './Login'

export default function Main() {
  let [state, setState] = useState(false);
  let [username, setUsername] = useState("");

  return (
    <div>
      {
        state ? <Login username={username} setUsername={setUsername}/> : <Register setState={setState} setUsername={setUsername}/> 
      }
    </div>
  )
}
