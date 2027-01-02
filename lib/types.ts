export type BlogCategory = {
    id: string;
    name: string;
    slug: string;
    description: string;
};

export type BlogTag = {
    id: string;
    name: string;
    slug: string;
};

export type BlogPost = {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string[];
    coverImageUrl: string;
    readingTime: number;
    publishedAt: string;
    authorName: string;
    category: BlogCategory;
    tags: BlogTag[];
};

export type BlogComment = {
    id: string;
    postId: string;
    authorName: string;
    body: string;
    createdAt: string;
};

// export type PostCardPost = {
//     post: BlogPost;
// }