import styles from "../components/MovieCard.css"
import {Link} from "react-router-dom"

export function MovieCard({movie}){
    const imageUrl="https://image.tmbd.org/t/p/w300"+movie.poster_path

    return (
    <li className={styles.MovieCard}>
        <Link>
            <img
                width={230}
                height={345}
                src={"https://lh3.googleusercontent.com/drive-storage/AJQWtBN_Tc5IeJVaLQ6ChkymY-4Nfb6sb-rOuKG0B3ITQzOgYfVDoBY_tymr4L_KwZXBu53CjeA9l4jz5-tMA1eyYEswMFaB4lI-feDcLmgNEd1CGVGoGw=w1366-h633?auditContext=forDisplay"}
                alt={movie.title}
                className="MovieImage"
            />
        </Link>
        <div>{movie.title}</div>
    </li>
    );
}