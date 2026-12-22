export default function AccountInfoHeader({name, login, bio, avatar, date}) {
    function formatJoinDate(date) {
        const oldDate = new Date(date);
        return oldDate.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    }

    return (
        <section className="account-info-header">
            <div className="account-info-header__wrapper">
                    <img src={avatar} alt="user icon" className="account-info-header__icon"/>
                <div className="account-info-header__main-info">
                    <span className="account-info-header__name">{name}</span>
                    <span className="account-info-header__nickname">@{login}</span>
                    <span className="account-info-header__date-registr">Joined {formatJoinDate(date)}</span>
                </div>
                <span className="account-info-header__date-registration">Joined {formatJoinDate(date)}</span>
            </div>

            <p className="account-info-header__bio">
                {bio ? bio : 'This profile has no bio'}
            </p>
        </section>
    )
}