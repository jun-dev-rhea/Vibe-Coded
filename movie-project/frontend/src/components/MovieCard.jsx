import '../css/MovieCard.css'

function MovieCard({movie})
{

    function onFavoriteClick()
    {
        alert("clicked")
    }

        return (
            <div className="movie-card">
        <div className="movie-poster">
            <img
                src={movie.poster_url || `https://via.placeholder.com/300x450?text=${encodeURIComponent(movie.title)}`}
                alt={movie.title}
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://via.placeholder.com/300x450?text=${encodeURIComponent(movie.title)}`; }}
            />
            <div className="movie-overlay">
                <button className="favorite-btn" onClick={onFavoriteClick}>
                    💛
                </button>
            </div>
        </div>

        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date}</p>
        </div>
      </div>  
    )
}

export default MovieCard