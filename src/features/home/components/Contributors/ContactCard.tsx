import chatwoot from "../../../../assets/icons/chatwoot.svg"
import email from "../../../../assets/icons/email.svg"
import type { ReactElement } from "react";
export default function ContactCard(): ReactElement {
    return (
        <div className="contact-card">
            <h4 className="contact-title">Have an idea? <br />
                We'd love to hear from you.</h4>
            <div className="contact-buttons">
                <button className="chat-button">Try Chatwoot
                    <img src={chatwoot} alt="" />

                </button>
                <button className="email-button">Email
                    <img src={email} alt="" />
                </button>
            </div>
        </div>
    )
}