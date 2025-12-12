import logo from './logo.svg';
import './App.css';
import Home from './Pages/Home';
import { Route, Routes } from 'react-router-dom';
import Favorites from './Pages/Favorites';
import NavBar from './Components/NavBar';
import { MovieProvider } from './Components/Context/MovieContext';
//import MovieCard from './Components/MovieCard'

function App() {
  return (
    <MovieProvider>
      <NavBar/>
  <main className='main-content'>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/favorites" element={<Favorites/>}></Route>

    </Routes>
  </main>
  </MovieProvider>
  );
}


export default App;
