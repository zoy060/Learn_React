import React from "react";

export default function Student({
  name = "Your Name",
  id = 1113,
  batch = "Your Batch",
}) {
  return (
    <div
      style={{
        color: "#fff",
        border: "1px solid red",
        borderRadius: "40px",
        padding: "10px",
        minHeight: "180px",
        width: "300px",
        fontFamily: "Arial, Noto Sans",
        // backgroundColor :  "#2A7B9B",
        background:
          "linear-gradient(90deg,#0990c5ff 0%, #17d466ff 50%, #ebd82cff 100%)",
      }}
    >
      <h2>{name}</h2>
      <p>{id}</p>
      <p>{batch}</p>
    </div>
  );
}
