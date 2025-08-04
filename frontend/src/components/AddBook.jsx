import React, { useState } from "react";

export const AddBook = () => {
  const [data, setData] = useState({
    title: "",
    author: "",
    publishedYear: "",
    genre: "",
    language: "",
    country: "",
    rating: "",
    summary: "",
    coverImageUrl: "",
  });

  const [successMessage, setSuccessMessage] = useState();
  const [errorMessage, setErrorMessage] = useState();

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setData({
      ...data,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = "http://localhost:1020/book/add";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include",
      });
      const result = await response.json();
      console.log(result)
      const { success, message } = result;
      if (success) {
        setSuccessMessage(message);
      } else {
        setErrorMessage(message);
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <>
      {successMessage && <p>{successMessage}</p>}
      {errorMessage && <p>{errorMessage}</p>}

      <h2>Add Book Form</h2>
      <form onSubmit={handleSubmit}>
        <p>Title:</p>
        <input type="text" name="title" onChange={handleChange} />
        <p>Author:</p>
        <input type="text" name="author" onChange={handleChange} />
        <p>Published Year:</p>
        <input type="number" name="publishedYear" onChange={handleChange} />
        <p>Genre:</p>
        <input type="text" name="genre" onChange={handleChange} />
        <p>Language:</p>
        <input type="text" name="language" onChange={handleChange} />
        <p>Country:</p>
        <input type="text" name="country" onChange={handleChange} />
        <p>Rating:</p>
        <input type="text" name="country" onChange={handleChange} />
        <p>Summary:</p>
        <input type="text" name="summary" onChange={handleChange} />
        <p>coverImageUrl:</p>
        <input type="text" name="coverimageUrl" onChange={handleChange} />

        <br />
        <br />
        <button type="submit">Click to Submit</button>
      </form>
    </>
  );
};
