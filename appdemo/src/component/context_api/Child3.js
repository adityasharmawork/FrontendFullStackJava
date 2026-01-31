import React, { useContext } from 'react'
import nameContext from './context';

export default function Child3() {
    const text = useContext(nameContext);
  return (
    <div>
        <h2>Child3 COMPONENT</h2>
        <p>{text}</p>
    </div>
  )
}
