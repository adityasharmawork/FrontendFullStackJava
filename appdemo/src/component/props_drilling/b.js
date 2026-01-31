import React from 'react'
import C from './c'

export default function B({text}) {
  return (
    <div>
        <h2>B COMPONENT</h2>
        <C text={text} />
    </div>
  )
}
