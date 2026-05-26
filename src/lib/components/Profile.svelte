<div class="profile">
    <div class="avatar">
        <img src="src/assets/aug.jpg" alt="Avatar do perfil" />
    </div>

    <div class="identity">
        <h2>Augusto Mitsugui</h2>
        <p>@augustomitsugui</p>
    </div>
    <div class="bio">
        <p>
            Desenvolvedor Web e Artista na maior parte do tempo!
        </p>
    </div>

    <div class="stats">
        <div>
            <strong>321</strong>
            <span>Posts</span>
        </div>
        <div>
            <strong>1M</strong>
            <span>Followers</span>
        </div>
        <div>
            <strong>30</strong>
            <span>Following</span>
        </div>
    </div>
</div>

<style>
    .bio {
        margin-bottom: 2px;
        color: #7a6f67;
        font-size: 0.9rem;
        text-align: center;
    }
    .profile {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        padding: 18px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.72);
        border: 1px solid rgba(17, 17, 17, 0.05);
        box-shadow: 0 6px 18px rgba(17, 17, 17, 0.03);
    }

    .identity {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
    }

    .identity h2 {
        margin: 0;
        font-size: 1.05rem;
        font-weight: 800;
        color: #111111;
    }

    .identity p {
        margin: 0;
        color: #7a6f67;
        font-size: 0.9rem;
    }

    .avatar {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 4px;
        background: linear-gradient(
            135deg,
            #f09433 0%,
            #e6683c 25%,
            #dc2743 50%,
            #cc2366 75%,
            #bc1888 100%
        );
        width: 108px;
        border-radius: 50%;
        overflow: hidden;
    }

    img {
        display: block;
        width: 100%;
        border-radius: 50%;
        background-color: #ffffff;
        padding: 2px;
    }

    .stats {
        display: flex;
        gap: 18px;
        width: 100%;
        justify-content: space-between;
        padding-top: 6px;
    }

    .stats div {
        display: flex;
        flex-direction: column;
        align-items: center;
        min-width: 0;
    }

    .stats strong {
        color: #111111;
        font-size: 0.98rem;
        line-height: 1.05;
    }

    .stats span {
        color: #7a6f67;
        font-size: 0.78rem;
        line-height: 1.1;
    }
</style>
