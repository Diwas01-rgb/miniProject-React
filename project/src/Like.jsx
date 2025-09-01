import { useState } from "react";

const Like = () => {
 const[like, setLike] = useState("🤍")

 
 const clicked = ()=>{
    setLike(like=="🤍"? "❤️":"🤍")
 }

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50">
      <h1 className="text-blue-800 text-4xl font-bold mb-10 text-center drop-shadow-md">
        Like Toggle
      </h1>

      <button onClick={clicked}
        className="px-8 py-4 rounded-full bg-gray-100 text-black text-4xl shadow-md cursor-pointer hover:bg-red-300"
      >
        {like}Like
      </button>
    </div>
  );
};
export default Like;
