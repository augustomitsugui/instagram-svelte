export interface Photo {
    id: string;

    image: string;

    author: string;

    likes: number;

    comments: number;

    avatar: string;
}

export type PhotoList = Photo[];