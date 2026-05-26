import { getPhotos } from '../api/photo.service';
import type { PhotoList } from '../models/photo.model';

class PhotoState {
    photos = $state<PhotoList>([]);

    async loadPhotos() {
        this.photos = await getPhotos();
    }
}

export const photoState = new PhotoState();