// Write your code here
import Slider from 'react-slick'

import MovieItem from '../MovieItem'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const MoviesSlider = props => {
  const {moviesDetails} = props

  const settings = {
    dots: false,
    slidesToShow: 4,
    slidesToScroll: 2,
  }

  return (
    <>
      <Slider {...settings}>
        {moviesDetails.map(eachMovie => (
          <MovieItem key={eachMovie.id} moviesData={eachMovie} />
        ))}
      </Slider>
    </>
  )
}

export default MoviesSlider
