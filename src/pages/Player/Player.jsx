import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { replace, useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  //useParams() (from react-router-dom) returns an object containing all the dynamic parameters from your URL.
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NDlmMGZhNmI3MzhlOGM3YTQ1NmFhZWFlNGNmODYwMyIsIm5iZiI6MTc2MTEwMTkyNC44ODUsInN1YiI6IjY4Zjg0ODY0M2JiYzk0MzAwYjQ4MmUyZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.oPMctDSIrntVJdgQ_CzxZlGnEnDrOqfJWv-TW9S4G7I'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0]))
      .catch(err => console.error(err));
  }, [])

  return ( // What replace do is when you click on home or let suppose on any page it clear the history of previous pages so that if user wants to go back he won't.
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={() => { navigate('/', { replace: true }) }} />
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
