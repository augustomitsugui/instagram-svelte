import { RANDOM_PHOTOS } from './urls';
import { randomNumber } from '../utils/random';

import type { PhotoList } from '../models/photo.model';

const AUTHOR_NAMES = [
    'Marcus',
    'Lea',
    'Rayan',
    'Marinice',
    'Thomas',
    'Bozhdar',
    'Bruna',
    'Luca',
    'Nina',
    'Kai',
];

export async function getPhotos(): Promise<PhotoList> {

    const response = await fetch(RANDOM_PHOTOS);

    const data = await response.json();

    return data.map((photo: any, index: number) => ({
        id: photo.id,

        image: photo.download_url,

        author: AUTHOR_NAMES[index % AUTHOR_NAMES.length] ?? photo.author,

        likes: randomNumber(10, 900),

        comments: randomNumber(1, 120),

        avatar: `https://i.pravatar.cc/150?img=${randomNumber(1, 70)}`
    }));
}