import { useState } from "react";
import axios from "axios";
import "../../Styles/create-food.css";

const CreateFood = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    video: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("video", formData.video);

    try {
      await axios.post("http://localhost:3000/api/food", data, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      alert("Food created successfully!");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="create-food-container">
      <h2>Create Food</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Food name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Food description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="video"
          accept="video/*"
          onChange={handleChange}
          required
        />

        {formData.video && (
          <video
            src={URL.createObjectURL(formData.video)}
            controls
            className="video-preview"
          />
        )}

        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreateFood;


