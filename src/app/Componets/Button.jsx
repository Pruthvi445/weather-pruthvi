import React from "react";

const Button =({ onClick, value })=>{ 

    return(
       <button 
           className="btn bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-2 transition duration-300"
           onClick={onClick}
           value={value}
       >
           {value}
       </button>
    )
}
export default Button;