<script lang="ts">
  import Sidebar from "./lib/components/Sidebar.svelte";
  import Feed from "./lib/components/Feed.svelte";
  import Stories from "./lib/components/Stories.svelte";
</script>

<main class="min-h-screen bg-stone-50">
  <Sidebar />

  <div class="page">
    <div class="divider" aria-hidden="true"></div>
    <div class="content">
      <Stories />
      <Feed />
    </div>
  </div>
</main>

<style>
  /* vertical divider between fixed sidebar and content */
  .divider {
    position: fixed;
    left: 300px;
    top: 0;
    width: 1px;
    height: 100vh;
    background: #e6e6e6;
    z-index: 6;
  }

  .page {
    margin-left: 300px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
  }
</style>
