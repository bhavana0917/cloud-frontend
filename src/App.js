import React, { useState } from "react";

function App() {
  const [employeeName, setEmployeeName] = useState("");
  const [file, setFile] = useState(null);

  const uploadFile = async () => {
    const formData = new FormData();
    formData.append("employeeName", employeeName);
    formData.append("file", file);

    try {
      const response = await fetch(
        "http://YOUR-EC2-PUBLIC-IP:3000/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Document Upload</h2>

      <input
        type="text"
        placeholder="Employee Name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
      />

      <br /><br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={uploadFile}>
        Upload to S3
      </button>
    </div>
  );
}

export default App;