import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';
import Routes from "./routers/routes";
import  {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import {landingPage} from "../pages/landingPage";
import {movieDetails} from "../pages/moviedetails";

export function MyRoute(){
    return(<Router>
        <Routes>
            <Route exact path="/"
            element={<landingPage/>}/>
            <Route exact path="/movies/:movieId"
            element={<movieDetails/>}/>
        </Routes>
    </Router>)
}
function App () {

    return (<div>

        <header>
            <h1 className='title'>Peliculas</h1>
        </header>
        <Routes/>
    </div>
    )
}