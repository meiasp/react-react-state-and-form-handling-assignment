import { useState } from "react";

function ProductForm() {
  const [nameData, setnameData] = useState("");
  const [imageData, setimageData] = useState("");
  const [priceData, setpriceData] = useState("");
  const [descriptionData, setdescriptionData] = useState("");
  const [emailData, setemailData] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nameError = nameData.trim() === "";
  const imageError = imageData.trim() === "";
  const priceError = priceData.trim() === "";
  const priceTooLow = priceData.trim() !== "" && Number(priceData) <= 0;
  const descriptionError = descriptionData.trim() === "";
  const emailError = emailData.trim() === "";

  const submitHandler = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    if (
      nameError ||
      imageError ||
      priceError ||
      priceTooLow ||
      descriptionError ||
      emailError
    ) {
      return;
    }
    const Data = {
      name: nameData,
      image: imageData,
      price: priceData,
      description: descriptionData,
      email: emailData,
    };
    alert(JSON.stringify(Data));
  };

  return (
    <form className="post-form" onSubmit={submitHandler}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter name here"
          value={nameData}
          onChange={(event) => setnameData(event.target.value)}
        />
        {isSubmitted && nameError && (
          <p className="error-message">Name is required.</p>
        )}
      </div>
      <div className="input-container">
        <label htmlFor="image">Image Url</label>
        <input
          id="image"
          name="image"
          type="text"
          placeholder="Enter image url here"
          value={imageData}
          onChange={(event) => setimageData(event.target.value)}
        />
        {isSubmitted && imageError && (
          <p className="error-message">Image is required.</p>
        )}
      </div>
      <div className="input-container">
        <label htmlFor="price">Price</label>
        <input
          id="price"
          name="price"
          type="number"
          placeholder="Enter price here"
          value={priceData}
          onChange={(event) => setpriceData(event.target.value)}
        />
        {isSubmitted && priceError && (
          <p className="error-message">Price is required.</p>
        )}
        {isSubmitted && priceTooLow && (
          <p className="error-message">Price cannot be less than 0.</p>
        )}
      </div>
      <div className="input-container">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          type="text"
          placeholder="Enter description here"
          value={descriptionData}
          onChange={(event) => setdescriptionData(event.target.value)}
          rows={4}
          cols={30}
        />
        {isSubmitted && descriptionError && (
          <p className="error-message">Description is required.</p>
        )}
      </div>
      <div className="input-container">
        <label htmlFor="email">User's email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email here"
          value={emailData}
          onChange={(event) => setemailData(event.target.value)}
        />
        {isSubmitted && emailError && (
          <p className="error-message">Email is required.</p>
        )}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
