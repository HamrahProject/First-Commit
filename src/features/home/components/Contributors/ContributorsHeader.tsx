export default function ContributorsHeader(){
    return(
        <div className="contributors-header">
            <div className="contributors-header-title">
                <p className="terminal-text">$ git shortlog -sn</p>
                <h2 className="page-title">Contributors</h2>
                <p className="page-description">Behind every interface is a team of minds turning ideas into reality.</p>
            </div>
            <div className="contributors-header-button">
                More Info <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M23.0416 13.6801L5.54163 13.6801" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" stroke="#BF092F"/>
<path d="M15.9835 6.65157L23.0419 13.6796L15.9835 20.7087" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" stroke="#BF092F"/>
</svg>

            </div>
        </div>
        
    )
}

