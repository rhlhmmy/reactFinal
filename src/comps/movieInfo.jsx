import React, { useEffect, useState } from 'react'
import { Link, useParams} from 'react-router-dom'


export default function MovieInfo() {
    const params = useParams();
    const [item,setItem] = useState({})

    useEffect(() => {
        doApi();
    },[])

    const doApi = async() => {
        let url = `https://www.omdbapi.com/?i=${params["id"]}&apikey=90781f94`
        let resp = await fetch(url);
        let data = await resp.json();
        console.log(data);
        setItem(data)
    }

  return (
    <div className='container p-2 text-center'>
    <img src={item.Poster}
    alt= "" className="col-md-3"/>
    <h2>Movie name: {item.Title}</h2>
    <div>Runtime: {item.Runtime}</div>
    <div>Rating: {item.indbRating}</div>
    <div>Genre: {item.Genre}</div>
    <div className='col-md-5 mx-auto'>Plot: {item.Plot}</div>
    <Link className='btn btn-dark mt-3' to = {"/home"}>Back to list</Link>
    </div>
  )
}
