
let API = "http://localhost:3000";
let viewedUserId = null;

// ================= PROFILE PAGE =================

// LOAD PROFILE (SELF OR OTHER USER)
async function loadProfile(userId = null) {

    const currentUser = JSON.parse(localStorage.getItem("user"));

    // if no userId → show logged-in user profile
    viewedUserId = userId || currentUser.id;

    const resUser = await fetch(`${API}/users/${viewedUserId}`);
    const user = await resUser.json();

    document.getElementById("profileName").innerText = user.username;
    document.getElementById("profileBio").innerText = user.bio || "No bio yet";

    // LOAD POSTS
    const res = await fetch(`${API}/posts`);
    const posts = await res.json();

    const myPosts = posts.filter(p => p.userId === viewedUserId);

    const container = document.getElementById("myPosts");
    container.innerHTML = "";

    myPosts.forEach(post => {

        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <p>${post.content}</p>
            <small>${new Date(post.createdAt).toLocaleString()}</small>
        `;

        container.appendChild(div);
    });

    loadFollowStats(viewedUserId);
}

// FOLLOW / UNFOLLOW BUTTON
async function toggleFollow() {

    const currentUser = JSON.parse(localStorage.getItem("user"));

    if (currentUser.id === viewedUserId) {
        alert("You cannot follow yourself");
        return;
    }

    await fetch(`${API}/follow`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            followerId: currentUser.id,
            followingId: viewedUserId
        })
    });

    loadFollowStats(viewedUserId);
}

// LOAD FOLLOW COUNTS
async function loadFollowStats(userId) {

    const res1 = await fetch(`${API}/follow/followers/${userId}`);
    const followers = await res1.json();

    const res2 = await fetch(`${API}/follow/following/${userId}`);
    const following = await res2.json();

    document.getElementById("followersCount").innerText = followers.count;
    document.getElementById("followingCount").innerText = following.count;
}

// OPEN OTHER USER PROFILE
function openProfile(userId) {
    window.location.href = `profile.html?user=${userId}`;
}

// GO HOME
function goHome() {
    window.location.href = "home.html";
}

// AUTO LOAD PROFILE PAGE
if (window.location.pathname.includes("profile.html")) {

    const params = new URLSearchParams(window.location.search);
    const userId = params.get("user");

    loadProfile(userId);
}