import React, { useState } from "react";
import axios from "axios";

function PromptForm({ setCode }) {
  const [prompt, setPrompt] = useState("");

  const generateWebsite = async () => {
    const res = await axios.post("http://localhost:5000/api/generate", {
      prompt,
    });
    setCode(res.data.code);
  };

  return (
    <div className="mt-4">
      <textarea
        className="border p-2 w-full"
        placeholder="Describe your website..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button
        onClick={generateWebsite}
        className="bg-blue-500 text-white px-4 py-2 mt-2"
      >
        Generate Website
      </button>
    </div>
  );
}

export default PromptForm;
