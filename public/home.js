// Redirect if user is not logged in
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

// Load posts when page opens
window.onload = loadPosts;

// =====================
// Load All Posts
// =====================
async function loadPosts() {
<div class="actions">

    <button class="like"
        onclick="likePost(${post.id})">
        ❤️ ${post.likes}
    </button>

    ${
        post.user === currentUser.name
        ?
        `<button onclick="deletePost(${post.id})">
            Delete
        </button>`
        :
        ""
    }

</div>
    const response = await fetch("/posts");
    const posts = await response.json();

    const postContainer = document.getElementById("posts");
    postContainer.innerHTML = "";

    posts.forEach(post => {

        let commentsHTML = "";

        if (post.comments.length > 0) {
            post.comments.forEach(comment => {
                commentsHTML += `
                    <div>
                        <strong>${comment.user}</strong> :
                        ${comment.text}
                    </div>
                `;
            });
        }

        postContainer.innerHTML += `

        <div class="post">

            <h3>${post.user}</h3>

            <p>${post.content}</p>

            <div class="actions">

                <button class="like"
                    onclick="likePost(${post.id})">
                    ❤️ ${post.likes}
                </button>

            </div>

            <div class="comment-box">

                <input
                    type="text"
                    id="comment-${post.id}"
                    placeholder="Write a comment...">

                <button
                    class="comment"
                    onclick="addComment(${post.id})">
                    Comment
                </button>

            </div>

            <div class="comments">

                ${commentsHTML}

            </div>

        </div>

        `;

    });

}

// =====================
// Create Post
// =====================
async function createPost() {

    const content = document.getElementById("content").value;

    if (content.trim() === "") {
        alert("Please write something!");
        return;
    }

    await fetch("/posts", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            user: currentUser.name,
            content: content
        })

    });

    document.getElementById("content").value = "";

    loadPosts();

}

// =====================
// Like Post
// =====================
async function likePost(id) {

    await fetch(`/like/${id}`, {
        method: "POST"
    });

    loadPosts();

}

// =====================
// Add Comment
// =====================
async function addComment(id) {

    const input = document.getElementById(`comment-${id}`);

    const text = input.value;

    if (text.trim() === "") {
        return;
    }

    await fetch(`/comment/${id}`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            user: currentUser.name,
            text: text
        })

    });

    loadPosts();

}

// =====================
// Logout
// =====================
function logout() {

    localStorage.removeItem("currentUser");

    window.location.href = "index.html";

}