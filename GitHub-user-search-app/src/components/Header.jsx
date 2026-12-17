import terminalIcon from "../assets/terminal.png"
import moon from "../assets/moon.png"
import {useState} from "react";

export default function Header() {
    return (
        <header>
            <span className="header__logo">devfinder</span>
            <button type="button" className="header__btn">
                DARK
                <svg
                    width="20"
                    height="20"
                    viewBox="-1 -1 22 22"
                    xmlns="http://www.w3.org/2000/svg"
                    className="header__theme-icon"
                >
                    <path
                        d="M19.513 11.397a.701.701 0 00-.588.128 7.496 7.496 0 01-2.276 1.336 7.101 7.101 0 01-2.583.462 7.505 7.505 0 01-5.32-2.209 7.568 7.568 0 01-2.199-5.342c0-.873.154-1.72.41-2.49a6.904 6.904 0 011.227-2.21.657.657 0 00-.102-.924.701.701 0 00-.589-.128C5.32.61 3.427 1.92 2.072 3.666A10.158 10.158 0 000 9.83c0 2.8 1.125 5.342 2.967 7.19a10.025 10.025 0 007.16 2.98c2.353 0 4.527-.822 6.266-2.183a10.13 10.13 0 003.58-5.624.623.623 0 00-.46-.796z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                </svg>
            </button>
        </header>
    )
}