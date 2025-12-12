    import MovieCard from "../Components/MovieCard";
    import { searchMovies, getPopularMovies } from "../Components/Services/Api";
    import '../Components/css/Home.css'
    import { useEffect, useState } from "react";
import { useMovieContext } from "../Components/Context/MovieContext";




    function Home()
    {
        const [searchQuery, setsearchQuery] = useState("");


        const [movies, setMovies] = useState([]);
        const [error, setError] = useState(null);
        const [loading, setLoading] = useState(true);

        useEffect(() => {
            const loadPopularMovies = async() => {
                try{
                    const popularMovies = await getPopularMovies()
                    setMovies(popularMovies)
                } catch(err){
                    console.log(err)
                    setError("Failed to load movies.....")
                }
                finally{
                    setLoading(false)
                }
            }

            loadPopularMovies()
        },[])
        
    const handleSearch = async (e) =>
    {
        e.preventDefault()
        if (!searchQuery.trim()) return
        if (loading) return
        setLoading(true)
        try
        {
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }catch (err)
        {
        console.log(err)
        setError("Failed to search Movies")
        }finally {
        setLoading(false)
        };
    }
    return(
    <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" placeholder="search for Movies" className="search-input" value={searchQuery}
            onChange={(e) => setsearchQuery(e.target.value)}/>
            
            <button type="Submit" placeholder="submit" className="search-button">Submit</button>
        </form>
{error && <div className="error-message">{error}</div>}

        {loading && <div className="loading">Loading...</div>}

<div className="movies-grid">
  {movies.map(movie => (
    <MovieCard movie={movie} key={movie.id} />
  ))}
</div>
       
            </div>

    );


    }

    export default Home;