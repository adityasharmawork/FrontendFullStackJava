import React from 'react'

export default function Login({username, setUsername}) {
  return (
    <div style={{width: "30%", margin: "50px auto"}}>
        <h2 className="text-secondary">LOGIN</h2>
        <input type="text" placeholder='ENTER THE USERNAME' className="form-control" value={username} onChange={(e) => setUsername(e.target.value)}></input>
        <input type="password" placeholder='ENTER THE PASSWORD' className="form-control"></input>
        <button className='btn btn-secondary'>LOGIN</button>
    </div>
  )
}
