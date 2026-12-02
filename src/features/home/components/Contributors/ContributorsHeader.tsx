import ArrowRight from "../../../../assets/icons/arrowRight.svg"
import {Link} from "react-router-dom";
import type { ReactElement } from "react";
export default function ContributorsHeader():ReactElement{
    return(
        <div className="contributors-header">
            <div className="contributors-header-title">
                <p className="terminal-text">$ git shortlog -sn</p>
                <h2 className="page-title">Contributors</h2>
                <p className="page-description">Behind every interface is a team of minds turning ideas into reality.</p>
            </div>
            <Link to="/contributors" className="contributors-header-button">
                More Info 
                <img src={ArrowRight} alt="" />
            </Link>
        </div>
        
    )
}

