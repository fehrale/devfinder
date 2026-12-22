export default function AccountInfoBody({repos, followers, following}) {
    return (
        <section className="account-info-body">
            <div className="account-info-body__statistics">
                <div className="account-info-body__statistics-item">
                    <span className="account-info-body__statistics-title">Repos</span>
                    <span className="account-info-body__statistics-val-num">{repos}</span>
                </div>
                <div className="account-info-body__statistics-item">
                    <span className="account-info-body__statistics-title">Followers</span>
                    <span className="account-info-body__statistics-val-num">{followers}</span>
                </div>
                <div className="account-info-body__statistics-item">
                    <span className="account-info-body__statistics-title">Following</span>
                    <span className="account-info-body__statistics-val-num">{following}</span>
                </div>
            </div>
        </section>
    )
}