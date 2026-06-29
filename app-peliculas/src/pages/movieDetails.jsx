import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {get} from "../data/httpClient";
import {getMovieImg} from "../utils/getMovieImg";
import "../pages/moviedetails.css"

export function moviedetails(){
    const {movieId}=useParams();
    const [generos,setGeneros]=useState([]);
    const [movie,setMovie]=useState([]);
    useEffect(()=>{
        get("/movie/"+movieId).then((data)=>{
            setMovie(data);
            setGeneros(data.genres[0]);
        })
    },[movieId])
    return(
    <div className="detailsContainer">
        <img src={"https://media.tenor.com/_dyIsIWVDdwAAAAM/fuck-you-cat.gif"} alt={movie.title} className="col movieImage"/>
        <div className="col movieDetails">
        <p className="title">
            <stong>Titulo: </stong>
            {movie.title}
        </p>
        <p>
            <stong>Genero: </stong>
            {generos.name}
        </p>
        <p>
            <stong>Descripcion: </stong>
            {movie.overview}
        </p>
        </div>
    </div>
    );
}