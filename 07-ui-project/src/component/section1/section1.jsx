import React from 'react'
import Navbar from './navbar'
import Hero from './hero'



const section1 = (props) => {
  console.log(props.users);

  const darkmode = () => {
    if(document.body.style.backgroundColor === 'grey'){
      document.body.style.backgroundColor = 'green';
      return;
    }else{
      document.body.style.backgroundColor = 'grey';
    }
  }

  return (
    <div  className="px-6   h-screen w-full">
      <button className='p-2 text-white bg-black rounded-full mt-1 text-xs' onClick={darkmode}>dark mode</button>
      <Navbar />
      <Hero  users={props.users} />
     

    </div>
  )
}

export default section1
