import React, { use, useState } from "react";

const App = () => {
  const submitHandler = (e) => {
    e.preventDefault();
    const copytask = [...task];
    copytask.push({ title: title, note: note });

    setTask(copytask);

    setTitle("");
    setNote("");
  };

  const card = () => {
    <div className="flex items-center flex-col bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPQxxsb2vtDnWWj7Ri3lyLu9iv1y9qVaFMxg&s')] w-50 h-60 bg-blue-100 rounded-2xl text-black "></div>;
  };

  const [task, setTask] = useState([]);

  const [title, setTitle] = useState([""]);
  const [newtitle, setNewtitle] = useState([""]);
  const [note, setNote] = useState([""]);
  const [newnote, setNewnote] = useState([""]);

  return (
    <>
      <h1 className="pl-4">Add your notes here</h1>
      <div className="md-flex-row flex sm-flex-col  h-screen w-screen ">
        <form
          className="gap-2 flex flex-col items-flexstart  w-1/2 p-4 "
          action=""
        >
          <div className="flex items-flexstart flex-col gap-2">
            <input
              className="border-2 h-8 outline-none"
              type="text"
              placeholder="Enter your heading "
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
            />

            <textarea
              placeholder="this is textarea"
              className="border-2 h-50"
              name=""
              id=""
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
              }}
            ></textarea>
          </div>
          <button
            onClick={(e) => submitHandler(e)}
            className="rounded-2xl"
            type="submit"
          >
            Submit
          </button>
        </form>
        <div className="flex flex-col gap-2 h-screen w-1/2 bg-green-900 border-l-2 border-t-2 p-6">
          <h2 className="font-bold text-2xl">Here is your notes</h2>

          <div className="flex flex-wrap gap-2 h-full overflow-y-scroll">
          {task.map(function(elem,idx){
            console.log(elem);
            return <div key={idx} className="relative flex items-center flex-col bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPQxxsb2vtDnWWj7Ri3lyLu9iv1y9qVaFMxg&s')] w-50 h-60 bg-blue-100 rounded-2xl text-black ">
              <button className="absolute right-1.5 rounded-2xl top-1 px-4">delete</button>
              <h4 className="mt-7 uppercase">{elem.title}</h4>
              <p className="capitalize pl-7 pr-2">{elem.note}  </p>
            </div>;
          })}


          </div>
        </div>
      </div>
    </>
  );
};

export default App;
