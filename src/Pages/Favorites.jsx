import '../Components/css/Favorites.css';
import { useMovieContext } from "../Components/Context/MovieContext";
import MovieCard from "../Components/MovieCard";


function Favorites()
{
    
    const {favorites}=useMovieContext();

    if(favorites)
    return (
     <div className="favourites">
    <h2>Your Favourite Movies</h2>

    <div className="movies-grid">
  {favorites.map(movie => (
    <MovieCard movie={movie} key={movie.id} />
  ))}

</div>

        <div className="favourite-empty">
                <h2>No Favourites Movies Yet</h2>
                <p>Start adding the Favorite Movies and they will appear here</p>
        </div>
        </div>
    );
}

export default Favorites;