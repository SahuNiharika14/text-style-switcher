import React, { useState } from "react";

function FontChanger() {
  const [text, setText] = useState("");
  const [font, setFont] = useState("Inter");
  const [fontSize, setFontSize] = useState(24);

  const fonts = [
    "Inter",
    "Roboto",
    "Fleur De Leah",
    "Alumni Sans Pinstripe",
    "Iceland",
    "Caveat",
    "Homemade Apple",
    "Kalam",
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Font Changer</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter Your text"
        style={styles.input}
      />

      <select
        value={font}
        onChange={(e) => setFont(e.target.value)}
        style={styles.select}
      >
        {fonts.map((f, i) => (
          <option key={i} value={f}>
            {f}
          </option>
        ))}
      </select>

      <input
        type="range"
        min="14"
        max="60"
        value={fontSize}
        onChange={(e) => setFontSize(e.target.value)}
        style={styles.range}
      />

      <div
        style={{
          ...styles.preview,
          fontFamily: font,
          fontSize: `${fontSize}px`,
        }}
      >
        {text}
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "350px",
    margin: "40px auto",
    padding: "50px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  heading: { marginBottom: "15px" },
  input: {
    width: "99%",
    padding: "10px",
    marginBottom: "10px",
  },
  select: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
  },
  range: {
    width: "100%",
    marginBottom: "15px",
  },
  preview: {
    border: "1px dashed #aaa",
    padding: "15px",
    minHeight: "60px",
  },
};

export default FontChanger;



