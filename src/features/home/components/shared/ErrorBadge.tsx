import { type ReactElement } from "react";
import ErrorIcon from "../../../../assets/icons/ErrorBadge.svg"
export default function ErrorBadge():ReactElement{
    return(
        <div className="error-badge">
            <img className="error-badge-icon" src={ErrorIcon} alt="" />
            <p className="error-badge-text">HEAD · 404 path not found</p>
        </div>

    )
}