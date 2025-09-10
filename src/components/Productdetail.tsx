import React from 'react'
import { createBrowserRouter, RouterProvider, useParams } from 'react-router-dom'

export default function Productdetail() {
    const {id} = useParams();
  return (
    <div>
       <h1>Productdetail :{id}</h1> 
    </div>
  )
}
