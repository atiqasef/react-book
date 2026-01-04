import React from 'react'
import bookImage from '../../assets/books.jpg'

export default function Banner() {
    return (
        <div>
            <div className='flex items-center justify-around'>
                <div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, adipisci?</p>
                    <button className='btn btn-success'>Test Test</button>
                </div>
                <div>
                    <img className='w-50' src={bookImage} alt="" />
                </div>
            </div>
        </div>
    )
}
