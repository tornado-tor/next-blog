import Link  from "next/link";
import type {BlogPost} from '@/lib/types';
import { dateFormatter } from "@/lib/utils";
import { Clock3 } from "lucide-react";

type PostCardProps = {
    post: BlogPost;
};

const PostCard = ({ post }: PostCardProps) => {
    return (
        <article className="post-card">
            <Link href={`/posts/${post.slug}`} className="post-card__media">
                <img
                    src={post.coverImageUrl}
                    alt={post.title}
                    className="post-card__image"
                />
            </Link>
            {/* Content */}
            <div className="post-card__body">
                <div className="post-card__meta">
                    <time dateTime={post.publishedAt}>
                        {dateFormatter.format(new Date(post.publishedAt))}
                    </time>
                    <Link className="post-card__category" href={`/categories/${post.category.slug}`}>
                    {post.category.name}
                    </Link>
                </div>

                <h2 className="post-card__title">{post.title}</h2>
                <p className="post-card__excerpt">{post.excerpt}</p>

                {/* Footer */}
            <div className="post-card__footer">
                <span className="post-card__reading">
                    <Clock3 size={16} aria-hidden="true" />
                    ({post.readingTime} мин)
                </span>
                {/* Tags */}
                <ul className="tag-list" aria-label="Метки поста">
                    {post.tags.map((tag) => (
                        <li key={tag.id} className="tag-list__item">
                            <span className="tag-list__link">#{tag.name}</span>
                        </li>
                    ))}
                </ul>
            </div>
            </div>
        </article>
    );
};

export default PostCard;