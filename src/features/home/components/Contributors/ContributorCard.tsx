import { Link } from "react-router-dom";

type ContributorCardProps={
    name:string;
    lastName:string;
    image:string;
    slug:string;

}
export default function ContributorCard({
    name,
    lastName,
    image,
    slug
}:ContributorCardProps){
    return(
        <Link to={`/contributors/${slug}`} className="contributor-card">
            <img src={image} alt={`${name}${lastName}`} className="contributor-image" />
            <div className="contributor-name">
                <p>{name}</p>
                <p>{lastName}</p>
            </div>
        </Link>
        

    )
}