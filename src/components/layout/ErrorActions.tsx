import { Link } from "react-router-dom";
import { type ReactElement } from "react";
export default function ErrorActions():ReactElement{
    return(
        <div className="error-actions">
            <Link to="/" className="error-button error-button-primary">
                Back to root
            </Link>
            <Link to="/projects" className="error-button error-button-secondary">
                See our Projects
            </Link>
        </div>
    )
}