export default function AccountInfoHeader() {
    return (
        <section className="account-info-header">
                <div className="account-info-header__main-info">
                    <span className="account-info-header__name">The Octocat</span>
                    <span className="account-info-header__date-registration">Joined 25 Jan 2011</span>
                </div>
                <span className="account-info-header__nickname">@octocat</span>
        </section>
    )
}