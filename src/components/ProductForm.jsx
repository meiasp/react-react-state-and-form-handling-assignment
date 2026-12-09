import { useState } from 'react';

function ProductForm() {
  //มีหลาย input เลยรวมเปน object
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  const [errors,setErrors] = useState({}); //ค่าเริ่มต้นเป็น {} (object ว่าง)

  const handleChange = (e) => {
    const {name,value} = e.target// = const name = e.target.name; const value = e.target.value;
    setFormData({ ...formData, [name]: value });
  }
  
  const handleSubmit = (e) => {
    e.preventDefault(); // กันรีโหลดหน้า กันกระพิบ
    const newErrors = {};

    if (formData.name.trim() === ""){
      newErrors.name = "Name is required."
    }

    if (formData.image.trim() === "") {
      newErrors.image = "Image is required.";
    }

    if (formData.description.trim() === "") {
      newErrors.description = "Description is required.";
    }

    if (formData.price === "") {
      newErrors.price = "Price is required.";
    } else if (Number(formData.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() === "") {
    newErrors.email = "Email is required.";
    } else if (!emailPattern.test(formData.email)) {
    newErrors.email = "Invalid email format.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;   // มี error อยู่ หยุดตรงนี้เลย ไม่ไปถึง alert
    }

    alert(JSON.stringify(formData, null,2));
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name} //แสดงสิ่งที่อยุ่ใน state
            onChange={handleChange}
          />
        </label>
        {errors.name && <p className = "error">{errors.name}</p>}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image} //แสดงสิ่งที่อยุ่ใน state
            onChange={handleChange}
          />
        </label>
        {errors.image && <p className="error">{errors.image}</p>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price} //แสดงสิ่งที่อยุ่ใน state
            onChange={handleChange}
          />
        </label>
        {errors.price && <p className="error">{errors.price}</p>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={formData.description} //แสดงสิ่งที่อยุ่ใน state
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && <p className="error">{errors.description}</p>}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={formData.email} //แสดงสิ่งที่อยุ่ใน state
            onChange={handleChange}
          />
        </label>
        {errors.email && <p className="error">{errors.email}</p>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
