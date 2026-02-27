// Write your code here
import {Component} from 'react'
import MoviesSlider from '../MoviesSlider'
import './index.css'

class PrimeVideo extends Component {
  render() {
    const {moviesList} = this.props
    const actionMoviesDetails = moviesList.filter(
      eachMovie => eachMovie.categoryId === 'ACTION',
    )

    const comedyMoviesDetails = moviesList.filter(
      eachMovie => eachMovie.categoryId === 'COMEDY',
    )

    return (
      <div className="bg-prime-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
          alt="prime video"
          className="prime-video-img"
        />

        <div className="movies-content-container">
          <h1 className="action-movies-text">Action Movies</h1>
          <MoviesSlider moviesDetails={actionMoviesDetails} />
          <h1 className="action-movies-text">Comedy Movies</h1>
          <MoviesSlider moviesDetails={comedyMoviesDetails} />
        </div>
      </div>
    )
  }
}

export default PrimeVideo
