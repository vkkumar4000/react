import React from 'react'

const App = () => {

const wheelscroll=(e)=>{
  console.log(e.screenX,e.screenY);
}




  return (
    <div>
      
<div className=' h-screen w-screen bg-blue-600' onMouseMove={(e)=>wheelscroll(e)}>


</div>





    </div>
  )
}

export default App
