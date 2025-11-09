export interface Post {
    id?: number;
    title: string;
    image?: string;
    description: string;
    createdAt: string;
    category: string;
    authorId?: number;
    authorName?: string;
}