import React, { useEffect, useState } from 'react'
import Book from '../book/Book';

export default function Books() {
    const [allBooks, setAllBooks] = useState([]);
    useEffect(() => {
        fetch("booksData.json")
        .then(res => res.json())
        .then(data => {setAllBooks(data)})
    }, [])
  return (
    <div className='grid grid-cols-3 gap-5'>
        {
            allBooks.map(singleBook => <Book key={singleBook.id} singleBook={singleBook}></Book>)
        }
    </div>
  )
}
