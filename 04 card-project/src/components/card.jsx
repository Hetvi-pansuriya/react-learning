import React from 'react'
import { Bookmark } from "lucide-react";

const card = (props) => {
  return (
    <div className="card">
          <div className="top">
            <img
              src={props.img}
              alt=""
            />
            <button>Save <Bookmark size={15}/></button>
          </div>
          
          <div className="center">
            <h3>{props.c_name} <span>{props.time}</span></h3>
            <h2>{props.role}</h2>
            <div className="type">
              <h4>{props.type1}</h4>
              <h4>{props.type2}</h4>
            </div>

          </div>

          <div className="bottom">
            <div>
                <h3>{props.salary}</h3>
                <p>{props.loaction}</p>
            </div>
              <button>Apply now</button>
          </div>
    </div>
  )
}

export default card