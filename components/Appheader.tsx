import Link from 'next/link';

const AppHeader = () => {
    return (
        <header className="site-header">
            <Link className="brand" href="/">
                <span className="bran__mark" aria-hidden="true">
                    SB
                </span>
                <span className="brand__text">Study Blog</span>
            </Link>

            <nav className="site-nav" aria-label="Основная навигация">
                <Link className="site-nav__link" href="/">
                    Посты
                </Link>
                <Link className="site-nav__link" href="/#categories">
                    Категории
                </Link>
                <Link className="site-nav__link" href="/login?mode=login">
                    Войти
                </Link>
                <Link className="site-nav__link" href="/login?mode=register">
                    Регистрация
                </Link>
            </nav>
        </header>
    );
};

export default AppHeader;
