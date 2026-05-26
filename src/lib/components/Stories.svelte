<script lang="ts">
    import { userState } from "../states/user-state.svelte";

    userState.loadUsers();
</script>

<h1>Stories</h1>
<div class="stories">
    {#each userState.users as user}
        <div class="story" title={user.username}>
            <div class="icon-border">
                <img src={user.avatar} alt={`Story de ${user.username}`} />
            </div>
            <span class="username">{user.username}</span>
        </div>
    {/each}
</div>

<style>
    h1 {
        padding: 1em;
        font-weight: 500;
        margin: 0;
        font-size: 1.5rem;
        color: #111111;
    }
    .stories {
        display: flex;
        gap: 16px;
        padding: 12px;
        background: rgba(255, 255, 255, 0.72);
        border: 1px solid rgba(17, 17, 17, 0.05);
        box-shadow: 0 6px 18px rgba(17, 17, 17, 0.03);
        border-radius: 12px;
        max-width: 100%;
        overflow-x: auto;
        overflow-y: hidden;
        overscroll-behavior-x: contain;
        -webkit-overflow-scrolling: touch;
    }

    .story {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        width: 80px;
        flex: none;
    }

    .icon-border {
        width: 88px;
        height: 88px;
        border-radius: 50%;
        background: linear-gradient(
            135deg,
            #f09433 0%,
            #e6683c 25%,
            #dc2743 50%,
            #cc2366 75%,
            #bc1888 100%
        );
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .icon-border img {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background-color: #ffffff;
        padding: 2px;
        object-fit: cover;
    }

    .story img {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        object-fit: cover;
    }

    .username {
        font-size: 0.75rem;
        color: #111111;
    }
</style>
