import React, { useEffect, useState } from 'react'

export const BookByAuthor = ({ author }) => {
    const [authors, setAuthors] = useState();

    const fetchData = async () => {
        const url = `http://localhost:1020/book/author/${author}`;
        const response = await fetch(url, {
            method: "GET",
            credentials: "include"
        });
        const result = await response.json();
        setAuthors(result?.data)
    }

    useEffect(() => {
        fetchData()
    }, [])


    return (
        <>
        <h2>Books by {author}</h2>
       {
        authors ?  <>
         <ul>
            <li>{authors.title}</li>
        </ul>
        </> : <>
        <p>Loading...</p>
        </>
       }
        </>
    )
}
