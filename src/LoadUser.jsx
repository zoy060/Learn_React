import React, { useEffect } from "react";

export default function () {
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data)=> console.log(data));
  }, []);
  return <div className="text-rose-500 text-4xl"><button className="btn bg-success">Default</button></div>;
}
