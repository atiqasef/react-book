import React from 'react'
import { useLoaderData, useParams } from 'react-router'

export default function BookDetails() {
    const {id} = useParams();
    const bookId = parseInt(id);
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === bookId);
    const {bookName, image} = singleBook
  return (
    <div>
        <img className='h-50 w-50' src={image} alt="" />
        <h5>{bookName}</h5>
        <button className="btn btn-primary mr-2">Read</button>
<button className="btn btn-secondary">Wish List</button>
    </div>
  )
}
