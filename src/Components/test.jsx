import React, { useState } from "react";
import { pipeline } from "@xenova/transformers";

function Test() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    married: "no",
    interests: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generate = async () => {
    setLoading(true);
    setImage(null);

    const prompt = `Cartoon avatar of a ${form.age}-year-old ${
      form.married === "yes" ? "married" : "single"
    } person named ${form.name}, interested in ${
      form.interests
    }. Digital cartoon style, colorful, fun.`;

    // Load model (first time takes a while)
    const pipe = await pipeline(
      "text-to-image",
      "Xenova/stable-diffusion-xl-base-1.0"
    );
    const output = await pipe(prompt);

    // Convert tensor to image blob
    const blob = await output[0].toBlob();
    setImage(URL.createObjectURL(blob));

    setLoading(false);
  };

  return (
    <div
      style={{ maxWidth: "600px", margin: "40px auto", textAlign: "center" }}
    >
      <h1>Cartoon Avatar Generator 🎨</h1>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />
      <select name="married" value={form.married} onChange={handleChange}>
        <option value="no">Single</option>
        <option value="yes">Married</option>
      </select>
      <input
        type="text"
        name="interests"
        placeholder="Interests"
        value={form.interests}
        onChange={handleChange}
      />

      <br />
      <button onClick={generate} disabled={loading}>
        {loading ? "Generating..." : "Create Cartoon"}
      </button>

      {image && (
        <div>
          <h2>Your Cartoon Avatar:</h2>
          <img
            src={image}
            alt="cartoon"
            style={{ maxWidth: "100%", marginTop: "20px" }}
          />
        </div>
      )}
    </div>
  );
}

export default Test;
