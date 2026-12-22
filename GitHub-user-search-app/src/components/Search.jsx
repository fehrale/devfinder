import search from "../assets/search.png"
import {useState} from "react";
import {getUserByUsername} from "../api.js";

export default function Search({setUserInfo}) {
    const [nickname, setNickname] = useState("")

    async function searchHandler(nickname) {
        if (nickname.trim().length === 0) return;
        const arrInfoUsers = await getUserByUsername(nickname);
        setUserInfo(arrInfoUsers);
    }

    return (
        <section className="search">
            <div className="search__wrapper">
                <img className="search__icon" src={search} alt="magnifying glass icon" />
                <input onChange={(event) => setNickname(event.target.value)} type="text" className="search__input" placeholder="Search GitHub username…" />
            </div>
                <button onClick={() => searchHandler(nickname)} className="search__btn">Search</button>
        </section>
    )
}