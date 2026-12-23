import Header from './components/Header';
import Search from './components/Search';
import AccountInfo from "./components/AccountInfo.jsx";
import {useState} from "react";
import user from "./assets/user.svg"

const defaultUser = {
    login: 'octocat',
    name: 'The Octocat',
    avatar_url: user,
    bio: 'This profile has no bio',
    created_at: '2011-01-25',
    followers: 3938,
    following: 9,
    public_repos: 8,
    location: 'San Francisco',
    blog: 'https://github.blog',
    twitter_username: null,
    company: '@github'
}

function App() {
    const [userInfo, setUserInfo] = useState(defaultUser);
    // const [theme, setTheme] = useState('light');
    const [error, setError] = useState('');
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.body.style.backgroundColor = savedTheme === 'dark' ? '#141D2F' : '#F6F8FF';
        return savedTheme;
    });

    return (
        <section className="container">
            <Header theme={theme} setTheme={setTheme} />
            <Search setUserInfo={setUserInfo} theme={theme} error={error} setError={setError}/>
            {error.length > 0 ? null : <AccountInfo userInfo={userInfo} theme={theme}/>}
        </section>
    )
}

export default App
