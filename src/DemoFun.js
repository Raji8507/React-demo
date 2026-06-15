import React, { useState } from "react";

function DemoFun() {
  const [msg, setMsg] = useState("Hello User");

  return (
    <div>
      <h1>{msg}</h1>

      <button
        onClick={() => setMsg("Welcome to React session!")}
      >
        Click Me
      </button>
    </div>
  );
}

export default DemoFun;