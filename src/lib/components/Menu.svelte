<script lang="ts">
    import HomeIcon from "~icons/material-symbols/home";
    import ProfileIcon from "~icons/material-symbols/person";
    import SettingsIcon from "~icons/material-symbols/settings";
    import ChatIcon from "~icons/material-symbols/chat";
</script>

<nav class="menu" aria-label="Navegação principal">
    <div class="menu-card">
        <ul class="menu-list">
            <li>
                <a
                    class="menu-link menu-link--active"
                    href="/"
                    aria-current="page"
                >
                    <span class="menu-icon-wrap">
                        <HomeIcon
                            style="width: 1.1rem; height: 1.1rem; flex: none;"
                        />
                    </span>
                    <span class="menu-text">Feed</span>
                    <span class="menu-badge">12</span>
                </a>
            </li>

            <li>
                <a class="menu-link" href="/profile">
                    <span class="menu-icon-wrap menu-icon-wrap--soft">
                        <ProfileIcon
                            style="width: 1.1rem; height: 1.1rem; flex: none;"
                        />
                    </span>
                    <span class="menu-text">Profile</span>
                </a>
            </li>

            <li>
                <a class="menu-link" href="/messages">
                    <span class="menu-icon-wrap menu-icon-wrap--soft">
                        <ChatIcon
                            style="width: 1.1rem; height: 1.1rem; flex: none;"
                        />
                    </span>
                    <span class="menu-text">Messages</span>
                    <span class="menu-badge">3</span>
                </a>
            </li>

            <li>
                <a class="menu-link" href="/settings">
                    <span class="menu-icon-wrap menu-icon-wrap--soft">
                        <SettingsIcon
                            style="width: 1.1rem; height: 1.1rem; flex: none;"
                        />
                    </span>
                    <span class="menu-text">Settings</span>
                </a>
            </li>
        </ul>
    </div>
</nav>

<style>
    .menu-card {
        padding: 10px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.72);
        border: 1px solid rgba(17, 17, 17, 0.05);
    }

    .menu-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .menu-link {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 12px 14px;
        border-radius: 16px;
        text-decoration: none;
        color: #1d1d1d;
        background: rgba(255, 255, 255, 0.6);
        border: 1px solid rgba(17, 17, 17, 0.06);
    }

    .menu-link--active {
        background: linear-gradient(
            135deg,
            rgba(240, 148, 51, 0.16) 0%,
            rgba(230, 104, 60, 0.08) 100%
        );
        border-color: rgba(230, 104, 60, 0.22);
    }

    .menu-icon-wrap {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 14px;
        background: linear-gradient(
            135deg,
            rgba(240, 148, 51, 0.2) 0%,
            rgba(230, 104, 60, 0.18) 100%
        );
        color: #bf4d2d;
        flex: none;
    }

    .menu-icon-wrap--soft {
        background: rgba(17, 17, 17, 0.05);
        color: #5a514a;
    }

    .menu-text {
        font-size: 0.96rem;
        font-weight: 700;
        line-height: 1.1;
    }

    .menu-badge {
        margin-left: auto;
        padding: 4px 8px;
        border-radius: 9999px;
        background: #111111;
        color: #ffffff;
        font-size: 0.72rem;
        font-weight: 700;
        line-height: 1;
    }
</style>
