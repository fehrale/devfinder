import loc from "../assets/location.png"
import link from "../assets/link.png"
import twit from "../assets/twitter.png"
import building from "../assets/building.png"

const defaultVal = 'Not Available';

export default function AccountInfoFooter({location, blog, twitter, company, theme}) {
    const arrSocial = [
        {id: 1, valueSocial: location, icon: loc},
        {id: 2, valueSocial: twitter, icon: twit},
        {id: 3, valueSocial: blog, icon: link},
        {id: 4, valueSocial: company, icon: building}
    ];
    return (
        <footer className="account-info-footer">
            <ul className="account-info-footer__social">
                {arrSocial.map((item) => (
                    <li key={item.id} className={`account-info-footer__li ${item.valueSocial ? '' : 'account-info-footer__li-opacity'}`}>
                        <img src={item.icon} alt="location icon" className="account-info-footer__icon"/>
                        {item.valueSocial === blog ?
                            <a target="_blank" className={`
                                ${item.valueSocial ? 'account-info-footer__blog' : 'account-info-footer__contact'}
                                ${theme === 'dark' ? 'dark__theme-text' : ''}
                            `}
                               href={item.valueSocial ? item.valueSocial : '#'}>
                                {item.valueSocial ? item.valueSocial : defaultVal}
                            </a>
                            :
                            <span className={`account-info-footer__contact ${theme === 'dark' ? 'dark__theme-text' : ''}`}>
                                {item.valueSocial ? item.valueSocial : defaultVal}
                            </span>
                        }
                    </li>
                ))}
            </ul>
        </footer>
    )
}