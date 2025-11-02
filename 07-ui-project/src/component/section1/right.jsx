import React from "react";
import Card from "./card";

const Right = (elem) => {
  console.log(elem.users);
  
  return (
    <div className="flex gap-3 overflow-x-auto h-full w-2/3 ">

{elem.users.map((user) => (
  <Card id={user.id}  img={user.img} intro={user.intro} tag={user.tag} />
))}





     
    </div>
  );
};

export default Right;
