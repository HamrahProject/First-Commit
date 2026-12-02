import ErrorActions from "./ErrorActions";
import ErrorAction from "./ErrorActions";
import ErrorBadge from "./ErrorBadge";
import ErrorContent from "./ErrorContent";
import TerminalWindow from "./TerminalWindow";
import { type ReactElement } from "react";
export default function NotFound():ReactElement{
    return(
     <section className="not-found">
          <div className="not-found-text">
            <ErrorBadge/>
            <ErrorContent/>
            <ErrorActions/>
        </div>
        <div className="not-found-terminal">
            <TerminalWindow/>
        </div>
     </section>
    )
}