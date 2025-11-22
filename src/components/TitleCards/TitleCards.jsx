import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'

const TitleCards = ({ title: props, category }) => {

  const [apiData, setApiData] = useState([]);
  // It is used to give reference to something that if we attach it something to it that means whatever we will do now will be applied to it
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NDlmMGZhNmI3MzhlOGM3YTQ1NmFhZWFlNGNmODYwMyIsIm5iZiI6MTc2MTEwMTkyNC44ODUsInN1YiI6IjY4Zjg0ODY0M2JiYzk0MzAwYjQ4MmUyZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.oPMctDSIrntVJdgQ_CzxZlGnEnDrOqfJWv-TW9S4G7I'
    }
  };

  const handleWheel = (event) => {
    cardsRef.current.scrollLeft += event.deltaX;// This moves the horizontal scroll position of the .card-list element (referred to by cardsRef).
    // Instead of scrolling vertically, that scroll amount is applied horizontally by adjusting scrollLeft.
  }

  //In React, useEffect is a Hook that lets you run side effects in your functional components.
  //In React, useEffect is used for running side effects — that means anything that happens outside React’s normal render process, such as:

  // Fetching data from an API
  // Setting up event listeners
  // Manipulating the DOM manually
  // Setting timeouts/intervals
  // Your fetch() call is an asynchronous side effect — it doesn’t directly produce UI, it fetches data after the component renders.
  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results))
      .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel', handleWheel)
  }, [])
  return (
    <div className='title-cards'>
      <h2>{props}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={'https://image.tmdb.org/t/p/w500' + card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards
