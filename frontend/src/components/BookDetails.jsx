import React, { useEffect, useState } from "react";

export const BookDetails = ({ title }) => {
    const [book, setBook] = useState();

    const fetchBooks = async () => {
        const url = `http://localhost:1020/book/title/${title}`;

        const response = await fetch(url, {
            method: "GET",
            credentials: "include",
        });
        const result = await response.json();
        // console.log(result);

        setBook(result?.data)
    };

    useEffect(() => {
        fetchBooks();
    }, [])

    return <>

        {
            book ? <>
                <h2>{book.title}</h2>
                <p><strong>Author: </strong> {book.author}</p>
                <p><strong>Release Year: </strong>{book.publishedYear}</p>
                <p><strong>Genre: </strong>{book.genre.join(", ")}</p>
            </> 
            : <>
            <p>Error occured while fetching the data</p>
            </>
        }
    </>;
};
