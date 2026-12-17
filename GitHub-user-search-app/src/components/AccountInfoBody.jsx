export default function AccountInfoBody() {
    return (
        <section className="account-info-body">
            <p className="account-info-body__bio">
                This profile has no bio
            </p>

            <div className="account-info-body__statistics">
                <div className="account-info-body__statistics-item">
                    <span className="account-info-body__statistics-title">Repos</span>
                    <span className="account-info-body__statistics-val-num">14</span>
                </div>
                <div className="account-info-body__statistics-item">
                    <span className="account-info-body__statistics-title">Followers</span>
                    <span className="account-info-body__statistics-val-num">3938</span>
                </div>
                <div className="account-info-body__statistics-item">
                    <span className="account-info-body__statistics-title">Following</span>
                    <span className="account-info-body__statistics-val-num">1</span>
                </div>
            </div>
        </section>
    )
}