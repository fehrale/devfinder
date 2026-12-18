import location from "../assets/location.png"
import link from "../assets/link.png"
import twitter from "../assets/twitter.png"
import building from "../assets/building.png"

export default function AccountInfoFooter() {
    return (
        <footer className="account-info-footer">
            <ul className="account-info-footer__social">
                <li className="account-info-footer__li account-info-footer__geo">
                    <img src={location} alt="location icon" className="account-info-footer__icon" />
                    <span className="account-info-footer__contact">San Francisco</span>
                </li>
                <li className="account-info-footer__li account-info-footer__twit">
                    <img src={twitter} alt="twitter icon" className="account-info-footer__icon"/>
                    <a className="account-info-footer__twit" href="#">@github</a>
                </li>
                <li className="account-info-footer__li account-info-footer__link">
                    <img src={link} alt="link icon" className="account-info-footer__icon"/>
                    <a className="account-info-footer__blog" href="#">@github</a>
                </li>
                <li className="account-info-footer__li account-info-footer__git">
                    <img src={building} alt="building icon" className="account-info-footer__icon"/>
                    <span className="account-info-footer__contact">Microsoft</span>
                </li>
            </ul>
        </footer>
    )
}