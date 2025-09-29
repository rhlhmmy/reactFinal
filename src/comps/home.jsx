// home.jsx
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import VodStrip from './vodStrip'
import VodList from './vodList'
import "./home.css"

function Home() {
  const [querys] = useSearchParams();
  const [ar, setAr] = useState([]);

  useEffect(() => {
    let searchQ = querys.get("s") || "superman";
    doApi(searchQ);
  }, [querys]);

  const doApi = async (_searchQ) => {
    const myUrl = `https://www.omdbapi.com/?s=${_searchQ}&apikey=90781f94`;
    const resp = await fetch(myUrl);
    const data = await resp.json();
    console.log(data);
    setAr(data.Search || []);
  };

  return (
    <React.Fragment>
      <VodStrip />
      <VodList vod_ar={ar} /> 
    </React.Fragment>
  )
}

export default Home;
