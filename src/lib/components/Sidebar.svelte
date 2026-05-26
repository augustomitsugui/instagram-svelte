<script lang="ts">
    import Profile from "./Profile.svelte";
    import Menu from "./Menu.svelte";
    import InstagramLogo from "~icons/mdi/instagram";
</script>

<div class="sidebar">
    <div class="brand">
        <InstagramLogo
            style="width: 1.6rem; height: 1.6rem; color: #e4405f; flex: none;"
        />
        <h1 class="text-3xl font-bold text-stone-800 logo">Instagram</h1>
    </div>
    <Profile />
    <Menu />
</div>

<style>
    .sidebar {
        width: 300px;
        position: fixed;
        left: 0;
        top: 0;
        height: 100vh;
        padding: 20px;
        overflow-y: auto;
        z-index: 10;

        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 2px 4px;
    }

    .brand h1 {
        padding: 5px;
    }

    .logo {
        text-align: start;
        margin: 0;
        background: linear-gradient(
            135deg,
            #f09433 0%,
            #e6683c 25%,
            #dc2743 50%,
            #cc2366 75%,
            #bc1888 100%
        );
        background-clip: text;
        -webkit-background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        padding: 2px 6px;
        font-size: 1.5rem;
        line-height: 1;
        font-weight: 800;
    }
</style>
