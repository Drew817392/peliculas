import placeholder from "../img/placeholder.png"
export function getMovieImg(path,width){
    return path ?'https://image.tmbd.org/t/p/w${width}${path}':placeholder
}