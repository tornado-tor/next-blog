import PostCard from '@/components/PostCard';
import { demoCategories, demoTags, demoPosts } from '@/lib/data';
import { Search } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
    return (
        <main className="page-main">
            {/* Intro (шапка, введение, вводный блок)*/}
            <section className="blog-intro" aria-labelledby="blog-title">
                <div className="blog-intro__heading">
                    <p className="eyebrow">Учебный проект</p>
                    <h1 className="blog-intro__title" id="blog-title">
                        Study Blog
                    </h1>
                </div>
                <div className="blog-intro__aside">
                    <form className="search-form search-form--inro">
                        <label className="search-form__label" htmlFor="search">
                            Поиск по блогу
                        </label>
                        <div className="search-form__group">
                            <input
                                type="search"
                                id="search"
                                className="search-form__input"
                                placeholder="Введите тему"
                            />
                            <button
                                className="search-form__button"
                                type="button"
                                aria-label="Поиск появится в следующем этапе"
                            >
                                <Search size={18} aria-hidden="true" />
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Toolbar (категории, Панель инструментов, панель фильтров) */}
            <section
                className="toolbar"
                id="categories"
                aria-label="Категории блога"
            >
                <nav className="category-strip" aria-label="Категории">
                    <Link
                        className="category-strip__link category-strip__link--active"
                        href="/"
                    >
                        Все
                    </Link>
                    {demoCategories.map((category) => (
                        <Link
                            className="category-strip__link"
                            href="/"
                            key={category.id}
                        >
                            {category.name}
                        </Link>
                    ))}
                </nav>
            </section>

            {/* Tags (Теги) */}
            <ul className="tag-cloud" aria-label="Метки">
                {demoTags.map((tag) => (
                    <li className="tag-cloud__item" key={tag.id}>
                        <span className="tag-cloud__link">#{tag.name}</span>
                    </li>
                ))}
            </ul>

            {/* Posts (вывод постов) */}
            <section className="post-section" aria-labelledby="posts-title">
                {/* Заголовок */}
                <div className="section-heading">
                    <h2 className="section-heading__title" id="posts-title">
                        Explore the Blog
                    </h2>
                </div>
                {/* Посты */}
                <div className="post-grid">
                        {demoPosts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                </div>
            </section>
        </main>
    );
}
