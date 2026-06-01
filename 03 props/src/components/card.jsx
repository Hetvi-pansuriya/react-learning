import React from 'react'

const card = (props) => {
  return (
      <div className="card">
        <img src={props.img} alt=" " />
        <h2>{props.user},{props.age}</h2>
        <p>This is a card component. It can be reused with different content.</p>
        <button>View profile</button>
      </div>
  )
}

export default card