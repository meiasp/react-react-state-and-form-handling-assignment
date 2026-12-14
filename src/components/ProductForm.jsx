import { useState } from "react";

function ProductForm() {
  // State เก็บค่าที่ผู้ใช้พิมพ์ในแต่ละ Input (key ตรงกับ name ของ Input)
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  // State เก็บ Error Message ของแต่ละ Input เช่น { name: "Name is required." }
  const [errors, setErrors] = useState({});

  // ทำงานทุกครั้งที่ผู้ใช้พิมพ์: อัปเดตเฉพาะช่องที่ถูกพิมพ์ ช่องอื่นคงค่าเดิมไว้
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  // ตรวจสอบข้อมูลทุกช่อง แล้วคืนค่าเป็น Object ของ Error (ถ้าว่าง = ข้อมูลถูกต้องทั้งหมด)
  const validateForm = () => {
    const newErrors = {};

    // trim() ตัดช่องว่างหัวท้ายออก เพื่อให้การพิมพ์แต่ Spacebar นับว่าเป็นการเว้นว่าง
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.image.trim()) {
      newErrors.image = "Image is required.";
    }

    // ค่าจาก Input เป็น String เสมอ จึงต้องแปลงเป็น Number ก่อนเทียบกับ 0
    if (!formData.price) {
      newErrors.price = "Price is required.";
    } else if (Number(formData.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    // Format ของ Email: ข้อความ + @ + ข้อความ + . + ข้อความ โดยไม่มีช่องว่าง
    const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailFormat.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }

    return newErrors;
  };

  // ทำงานเมื่อผู้ใช้กด Submit
  const handleSubmit = (event) => {
    // ป้องกันไม่ให้หน้าเว็บ Refresh ซึ่งเป็นพฤติกรรมปกติของ form
    event.preventDefault();

    // ตรวจสอบข้อมูล แล้วเก็บ Error ลง State เพื่อแสดงใต้ Input
    const newErrors = validateForm();
    setErrors(newErrors);

    // ถ้ามี Error อย่างน้อย 1 ช่อง ให้หยุดตรงนี้ ไม่ต้อง Alert
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // จัดเรียงข้อมูลตามรูปแบบที่กำหนด และแปลง price เป็นตัวเลข
    const product = {
      name: formData.name,
      price: Number(formData.price),
      image: formData.image,
      description: formData.description,
      email: formData.email,
    };

    // แปลง Object เป็นข้อความ JSON (ย่อหน้า 4 ช่อง) แล้วแสดงผ่าน alert
    alert(JSON.stringify(product, null, 4));
  };

  return (
    // noValidate ปิดการตรวจสอบของ Browser เพื่อให้แสดง Error Message ของเราแทน
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <h1>Create Product Form</h1>
      {/* ทุก Input เป็น Controlled Component: value มาจาก State และ onChange อัปเดต State */}
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        {/* แสดง Error Message ใต้ Input เฉพาะเมื่อช่องนั้นมี Error (ช่องอื่นใช้หลักการเดียวกัน) */}
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image}
            onChange={handleChange}
          />
        </label>
        {errors.image && <p style={{ color: "red" }}>{errors.image}</p>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleChange}
          />
        </label>
        {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && (
          <p style={{ color: "red" }}>{errors.description}</p>
        )}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
