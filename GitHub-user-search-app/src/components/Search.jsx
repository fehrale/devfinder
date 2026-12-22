import search from "../assets/search.png"
import {useState} from "react";
import {getUserByUsername} from "../api.js";

export default function Search({setUserInfo, theme, error, setError}) {
    const [nickname, setNickname] = useState("");
    const [isDisabled, setIsDisabled] = useState(false);

    async function searchHandler(nickname) {
        if (nickname.trim().length === 0) return;
        try {
            setError('');
            const arrInfoUsers = await getUserByUsername(nickname);
            setUserInfo(arrInfoUsers);
        } catch (error) {
            setError(error.message);
            setIsDisabled(true);
        }
    }

    return (
        <section className={`search ${theme === 'dark' ? 'dark-theme' : ''}`}>
            <div className="search__wrapper">
                <img className="search__icon" src={search} alt="magnifying glass icon"/>
                <input
                    onChange={
                        (event) => {
                            setNickname(event.target.value);
                            error ? setIsDisabled(false) : null;
                        }}
                    type="text"
                    className={`search__input ${theme === 'dark' ? 'dark-theme' : ''}`}
                    placeholder="Search GitHub username…"/>
            </div>
            {error && <span className="search__error">{error}</span>}
            <button onClick={() => searchHandler(nickname)} className="search__btn" disabled={isDisabled}>Search</button>
        </section>
    )
}