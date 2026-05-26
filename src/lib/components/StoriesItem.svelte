<script lang="ts">
  import type { User } from '../models/user.model';

  export let user: User;
</script>

<div class="story-item">
  <img src={user.avatar} alt="" />

  <p>{user.name}</p>
</div>

<style>
  .story-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 80px;
  }

  .story-item img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background-color: #ffffff;
    padding: 2px;
  }

  .story-item p {
    margin: 0;
    font-size: 0.9rem;
    color: #111111;
  }
</style>