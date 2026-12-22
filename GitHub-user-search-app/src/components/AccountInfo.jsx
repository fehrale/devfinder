import AccountInfoHeader from "./AccountInfoHeader.jsx";
import AccountInfoBody from "./AccountInfoBody.jsx";
import AccountInfoFooter from "./AccountInfoFooter.jsx";

export default function AccountInfo({userInfo, theme}) {
    return (
        <section className={`account-info ${theme === 'dark' ? 'dark-theme' : ''}`}>
            <img src={userInfo.avatar_url} alt="user icon" className="account-info__icon" />
            <div className="account-info__wrapper">
                <AccountInfoHeader
                    name={userInfo.name}
                    login={userInfo.login}
                    avatar={userInfo.avatar_url}
                    bio={userInfo.bio}
                    date={userInfo.created_at}
                    theme={theme}
                />
                <AccountInfoBody
                    repos={userInfo.public_repos}
                    followers={userInfo.followers}
                    following={userInfo.following}
                    theme={theme}
                />
                <AccountInfoFooter
                    location={userInfo.location}
                    blog={userInfo.blog}
                    twitter={userInfo.twitter_username}
                    company={userInfo.company}
                    theme={theme}
                />
            </div>
        </section>
    )
}