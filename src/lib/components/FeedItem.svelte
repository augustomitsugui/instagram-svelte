<script lang="ts">
    import type { Photo } from "../models/photo.model";
    import HeartIcon from "~icons/mdi/heart";
    import ChatIcon from "~icons/mdi/chat";

    export let photo: Photo;

    let liked = false;

    let likes = photo.likes;

    function toggleLike() {
        liked = !liked;

        if (liked) {
            likes++;
        } else {
            likes--;
        }
    }
</script>

<article class="feed-item">
    <div class="media">
        <img src={photo.image} alt={photo.author} />
    </div>

    <div class="content">
        <div class="header">
            <img class="avatar" src={photo.avatar} alt={photo.author} />

            <p class="author">
                {photo.author}
            </p>
        </div>

        <div class="actions">
            <button class="like-button" on:click={toggleLike}>
                <HeartIcon
                    color={liked ? "red" : "black"}
                />
            </button>

            <span>{likes}</span>

            <button class="comment-button">
                <ChatIcon />
            </button>
            <span>{photo.comments}</span>
        </div>
    </div>
</article>

<style>
    .feed-item {
        display: flex;
        flex-direction: column;
        background: #ffffff;
        border: 1px solid rgba(17, 17, 17, 0.05);
        box-shadow: 0 6px 18px rgba(17, 17, 17, 0.03);
        border-radius: 12px;
        overflow: hidden;
    }

    .media img {
        width: 100%;
        height: 10em;
    }

    .content {
        padding: 12px;
    }

    .header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 8px;
    }

    .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
    }

    .author {
        font-weight: bold;
        color: #111111;
    }

    .actions {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .like-button,
    .comment-button {
        background: none;
        border: none;
        cursor: pointer;
    }
</style>