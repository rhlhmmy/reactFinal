import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

function VodItem({ item }) {
  const poster = item?.Poster && item.Poster !== 'N/A'
    ? item.Poster
    : '/images/placeholder.jpg';

    const nav = useNavigate();

    // const onInfoClick = () => {
    //   nav(`/info.${item.imdbID}`)
    // }

  return (
    <div className="col-md-4 border p-2">
      <div className='border p-2 h-100 overflow-hidden shadow'>
      <img src={poster} alt={item?.Title} className="float-start me-2 w-25" />
      <h3 className="h5">{item?.Title}</h3>
      <div>Year: {item?.Year}</div>
      <Link className='btn btn-dark' to = {`/info/${item.imdbID}`}>More info</Link>
      {/* <button onclick={onInfoClick} className='btn btn-dark'>More info</button>
      <a
        className="btn btn-dark mt-2"
        href={`https://www.imdb.com/title/${item?.imdbID}/`}
        target="_blank" rel="noreferrer"
      >
        More info
      </a> */}
      </div>
    </div>
  )
}

export default VodItem
