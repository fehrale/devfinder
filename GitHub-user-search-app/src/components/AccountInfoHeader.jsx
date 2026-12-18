import user from "../assets/user.svg";

export default function AccountInfoHeader() {
    return (
        <section className="account-info-header">
            <div className="account-info-header__wrapper">
                    <img src={user} alt="user icon" className="account-info-header__icon"/>
                <div className="account-info-header__main-info">
                    <span className="account-info-header__name">The Octocat</span>
                    <span className="account-info-header__nickname">@octocat</span>
                    <span className="account-info-header__date-registr">Joined 25 Jan 2011</span>
                </div>
                <span className="account-info-header__date-registration">Joined 25 Jan 2011</span>
            </div>

            <p className="account-info-header__bio">
                This profile has no bio
            </p>
        </section>
    )
}