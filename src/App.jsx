import React, { useState } from "react";
import Student from "./Card";
import LoadUser from "./LoadUser";

export default function App() {
  const [myData, setMyData] = useState('');
  const [inputValue, setInputValue] = useState('');
      const handleChange = (event) => {
      setInputValue(event.target.value);
    };
  function changeData(){
    setMyData(inputValue);
    console.log(inputValue)
  }
  return (
    <>
      {/* <h1>Batch: {myData}</h1>
      <h1>Student List</h1>
      <Student 
      name ="Mizanur Rahman"
      id = "0272130005101113"
      batch = "58th B"
      />
      <input type="text" name="batch" id="batch"  value={inputValue}
      onChange={handleChange}/>
      <button onClick={changeData}>Click</button> */}
      <div className="flex flex-wrap">
        <LoadUser />
      <LoadUser />
      <LoadUser />
      <LoadUser />
      </div>
    </>
  );
}


