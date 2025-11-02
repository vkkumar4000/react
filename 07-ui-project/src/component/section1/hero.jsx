
import React from 'react'
import Left from './left'
import Right from './right'

const Hero = (props) => {
  console.log(props.users);
  
  return (
    <div className="flex h-[80%] w-full gap-3 ">
      <Left />
      <Right users={props.users} />
    </div>
  )
}

export default Hero
