import React, { useState } from 'react'
import Child1 from './Child1';
import nameContext from './context';

export default function Parent1() {
  let [text, setText] = useState("");
  return (
    <div>
      <h2>Parent COMPONENT</h2>
      <input type="text" placeholder="ENTER THE TEXT" onChange={(e) => setText(e.target.value)}></input>
      <nameContext.Provider value={text}>
        <Child1 />
      </nameContext.Provider>
    </div>
  )
}
