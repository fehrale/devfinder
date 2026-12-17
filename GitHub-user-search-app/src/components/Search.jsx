import search from "../assets/search.png"
export default function Search() {
    return (
        <section className="search">
            <div className="search__wrapper">
                <img className="search__icon" src={search} alt="magnifying glass icon" />
                <input type="text" className="search__input" placeholder="Search GitHub username…" />
            </div>
                <button className="search__btn">Search</button>
        </section>
    )
}