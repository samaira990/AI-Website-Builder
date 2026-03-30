import React from "react";

function Preview({ code }) {
  return (
    <div className="mt-5">
      <h2 className="text-xl font-semibold">Preview</h2>
      <iframe
        title="preview"
        srcDoc={code}
        className="w-full h-[500px] border"
      />
    </div>
  );
}

export default Preview;
