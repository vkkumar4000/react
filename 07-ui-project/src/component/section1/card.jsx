import React from "react";

const card = (elem) => {
  return (
    <div className=" flex  rounded-3xl overflow-hidden relative shrink-0  h-full w-50">
      <img
        className="h-full w-full object-cover"
        src={elem.img}
        alt="img"
      />
      <div className="p-4 flex flex-col justify-between absolute top-0 left-0  h-full w-full ">
        <h2 className="text-xs flex items-center justify-center font-bold rounded-full bg-white w-5 h-5">
          {elem.id}
        </h2>
        <div>
          <p className="text-lg leading-normal text-white mb-10">{elem.intro}
          </p>
          <div className="flex justify-between">
            <button className="text-xs font-medium rounded-full bg-blue-600  text-white px-2 py2">
              Satisfied
            </button>
            <button className="font-medium rounded-full bg-blue-600  text-white px-2 py2">
              <i className="ri-arrow-right-up-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default card;
