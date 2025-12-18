import { useState, useEffect } from 'react'
import axios from "axios"


function App() {

  const [films, setFilms] = useState([])

  useEffect( () => {}, [
    axios
      .get("http://api.themoviedb.org/3/search/movie?api_key=f33cd318f5135dba306176c13104506a&query=dragon")
      .then( (reponse) => {
        console.log(reponse.data.results)
        setFilms(reponse.data.results)
      })
  ] )

  return (
    <>
    <ul>
      {
      films.map( (film) => (
        <li>
          {film.title}
        </li>
      ))
      }
    </ul>
    </>
  )
}

export default App
