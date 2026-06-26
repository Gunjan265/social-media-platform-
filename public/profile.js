// Check login
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

// Load profile
window.onload = loadProfile;

// =========================
// Load Profile
// =========================
async function loadProfile() {

    document.getElementById("username").innerText = currentUser.name;

    document.getElementById("avatar").innerText =
        currentUser.name.charAt(0).toUpperCase();

    document.getElementById("bio").value =
        currentUser.bio || "";

    // Load Posts
    const response = await fetch("/posts");
    const posts = await response.json();

    const myPosts = posts.filter(post => post.user === currentUser.name);

    document.getElementById("postCount").innerText = myPosts.length;

    let html = "";

    myPosts.forEach(post => {

        html += `
        <div class="post">
            <h3>${post.user}</h3>
            <p>${post.content}</p>

            <p>❤️ ${post.likes}</p>

            <h4>Comments</h4>

            ${post.comments.map(comment => `
                <p><b>${comment.user}</b>: ${comment.text}</p>
            `).join("")}

        </div>
        `;

    });

    document.getElementById("myPosts").innerHTML = html;

    // Followers
    const followerResponse = await fetch("/followers");
    const followers = await followerResponse.json();

    const followerCount = followers.filter(
        f => f.following === currentUser.name
    ).length;

    const followingCount = followers.filter(
        f => f.follower === currentUser.name
    ).length;

    document.getElementById("followers").innerText = followerCount;
    document.getElementById("following").innerText = followingCount;
}

// =========================
// Save Bio
// =========================
async function saveBio() {

    const bio = document.getElementById("bio").value;

    const response = await fetch("/updateBio", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email: currentUser.email,
            bio: bio
        })

    });

    const data = await response.json();

    if (data.success) {

        currentUser.bio = bio;

        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );

        alert("Bio Updated Successfully!");

    } else {

        alert("Unable to update bio.");

    }

}