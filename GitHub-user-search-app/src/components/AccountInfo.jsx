import AccountInfoHeader from "./AccountInfoHeader.jsx";
import AccountInfoBody from "./AccountInfoBody.jsx";
import AccountInfoFooter from "./AccountInfoFooter.jsx";
import user from "../assets/user.svg"

export default function AccountInfo() {
    return (
        <section className="account-info">
            <img src={user} alt="user icon" className="account-info__icon" />
            <div className="account-info__wrapper">
                <AccountInfoHeader/>
                <AccountInfoBody/>
                <AccountInfoFooter/>
            </div>
        </section>
    )
}