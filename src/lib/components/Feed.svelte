<script lang="ts">
    import { photoState } from "../states/photo-state.svelte";
    import FeedItem from "./FeedItem.svelte";

    photoState.loadPhotos();
</script>

<h1>Feed</h1>
<div>
    <div class="feed">
        {#each photoState.photos as photo}
            <FeedItem {photo} />
        {/each}
    </div>
</div>

<style>
    div {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }
    .feed {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 20px;
    }
    h1 {
        padding: 1em;
        margin: 0;
        font-size: 1.5rem;
        color: #111111;
        font-weight: 500;
    }
</style>
