import React from 'react'
import {X} from "lucide-react"
import { useState } from 'react';

const App = () => {

   const [title,setTitle]=useState("")
   const [detail,setDetail]=useState("")

   const [task,setTask]=useState([]);

  const submitHandler=(e)=>{
    e.preventDefault();

    const copyTask=[...task];
    copyTask.push({title,detail})
    setTask(copyTask)

   
    setTitle(" ")
    setDetail("")
    
  }

  const deleteBtn=(idx)=>{
    console.log("btn deleted")
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask)
  }
 

  return (
    <div className="min-h-screen w-full bg-black text-white" >
      <form 
      onSubmit={submitHandler}
      className="flex flex-col items-start gap-4 p-10">
        <h1 className='text-4xl font-bold'>Add notes</h1>


         <input
         className="px-5 border-2 w-1/2 rounded outline-none py-2"
         type="text"
         placeholder="enter note"
         value={title}
         required
         onChange={(e)=>setTitle(e.target.value)}
         />

         <textarea
         className="px-5 border-2  w-1/2 flex items-start outline-none rounded py-2"
         type="text"
         placeholder="enter details"
         required
         value={detail}
         onChange={(e)=>{
          setDetail(e.target.value)
         }}
         />
         <button 
         className="bg-white
         active:bg-gray-300
          w-1/2 text-black px-5 py-2 rounded" >Add Note</button>
      </form>

      <div className='lg: w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent notes</h1>
        <div className="flex flex-wrap gap-5 mt-5 h-full overflow-auto" >
           { task.length==0?
            <h1> No tasks added </h1> :
           task.map((elem,idx)=>{

            return <div key={idx} className="h-52 min-h-[220px] w-40 rounded-xl bg-cover flex flex-col justify-between bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black">

            <div className="overflow-hidden mb-3 mr-5 ml-3">

              <h1 className="text-2xl font-bold  leading-tight pl-2 pt-4 ">{elem.title}</h1>
              <h4 className="pl-2 pt-5 pb-2 overflow-hidden text-gray-700 " >{elem.detail}</h4>
            </div>

            <div className=" text-white self-center"> 
            <button onClick={()=>{
              deleteBtn(idx)

            }}
              className="active:scale-95 bg-black px-3 py-1 rounded-2xl   w-17  " >delete</button>
            </div>
            </div>
           })}
        </div>
      </div>
    </div>
  )
}

export default App;


      