function getProfile() {
    const username = document.getElementById("username").value;
    const profileDiv = document.getElementById("profile");

    if (username === "") {
        profileDiv.innerHTML = "<p>Please enter a username</p>";
        return;
    }

    fetch(`https://api.github.com/users/${username}`)
        .then(response => response.json())
        .then(data => {
            if (data.message === "Not Found") {
                profileDiv.innerHTML = "<p>User not found</p>";
            } else {
                profileDiv.innerHTML = `
                    <img src="${data.avatar_url}">
                    <h3>${data.name || "No Name"}</h3>
                    <p>${data.bio || "No Bio"}</p>
                    <p>Repos: ${data.public_repos}</p>
                    <p>Followers: ${data.followers}</p>
                `;
            }
        })
        .catch(error => {
            profileDiv.innerHTML = "<p>Error fetching data</p>";
        });
}
