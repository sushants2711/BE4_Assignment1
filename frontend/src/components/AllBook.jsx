import React, { useEffect, useState } from "react";

export const AllBook = () => {
  const [data, setData] = useState([]);

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://localhost:1020/book", {
        method: "GET",
        credentials: "include",
      });
      const result = await response.json();
      setData(result?.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    const url = `http://localhost:1020/book/delete/${id}`;
    const response = await fetch(url, {
      method: "DELETE",
      credentials: "include"
    });
    const result = await response.json();

    const { success, message } = result;

    if(success) {
      window.location.reload();
    }
  }

  return (
    <>

      <h1>All Books</h1>
      <ul>
        {data.map((book, index) => (
          <li key={index}>{book.title} {" "} <button onClick={() => handleDelete(book._id)}>Delete</button></li>
        ))}
      </ul>
    </>
  );
};
