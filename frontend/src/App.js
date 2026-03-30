import React, { useState } from "react";
import PromptForm from "./components/PromptForm";
import Preview from "./components/Preview";

function App() {
  const [code, setCode] = useState("");

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold">AI Website Builder</h1>
      <PromptForm setCode={setCode} />
      <Preview code={code} />
    </div>
  );
}

export default App;
