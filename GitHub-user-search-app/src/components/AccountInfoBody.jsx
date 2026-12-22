export default function AccountInfoBody({repos, followers, following, theme}) {
    const arrStatistics = [
        {id: 1, name: 'Repos', val: repos},
        {id: 2, name: 'Followers', val: followers},
        {id: 3, name: 'Following', val: following}
    ];
    return (
        <section className="account-info-body">
            <div className={`account-info-body__statistics ${theme === 'dark' ? 'account-info-body__statistics--dark' : ''}`}>
                {arrStatistics.map(statistic => (
                    <div className="account-info-body__statistics-item" key={statistic.id}>
                        <span className={`account-info-body__statistics-title ${theme === 'dark' ? 'dark__theme-text' : ''}`}>{statistic.name}</span>
                        <span className={`account-info-body__statistics-val-num ${theme === 'dark' ? 'dark__theme-text' : ''}`}>{statistic.val}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}