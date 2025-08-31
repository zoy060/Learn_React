import React, { useEffect } from "react";

export default function () {
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data)=> console.log(data));
  }, []);
  return <div className="text-gray-200 text-center size-1/6 border-1 rounded-2xl m-3 p-2">
    <img className="rounded-2xl" src="https://images.unsplash.com/photo-1756302637887-1c00e98fd0cc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
    <h2>Demo Name</h2>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi, magnam?</p>
    <button className="btn b bg-gray-500 hover:bg-lime-100 hover:text-black">Default</button></div>;
}
