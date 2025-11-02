import React from 'react'
import Section1 from './component/section1/section1'
import Section2 from './component/section2/section2'


const App = () => {
  const users = [
    {img:'https://images.unsplash.com/photo-1526779259212-939e64788e3c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400',
      intro:'a software developer',
      tag:'good',
      id:1
     },
    {img:'https://images.unsplash.com/photo-1591779051696-1c3fa1469a79?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400',
      intro:'an engineer',
      tag:'best',
      id:2
     },
    {img:'https://images.unsplash.com/photo-1586810724476-c294fb7ac01b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400',
      intro:'Lorem ipsum . vitae, est rerum atque esse. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo, porro!',
     tag:'good',
      id:3
     },
    {img:'https://images.unsplash.com/photo-1526779259212-939e64788e3c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400',
      intro:'a Lorem ipsum . vitae, est rerum atque esse. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo, porro!',
      tag:'average',
      id:4
     },
    {img:'https://images.unsplash.com/photo-1526779259212-939e64788e3c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400',
      intro:'a product manager',
      tag:'good',
      id:5
     }
  ]
  return (
    <>

    <Section1 users={users}/>
    <Section2 />
    
    </>
  )
}

export default App
