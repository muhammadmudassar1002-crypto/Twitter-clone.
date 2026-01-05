let currentUser = { name: "You", handle: "@you", id: 1 }; // Default user
let users = [
    currentUser,
    { name: "User2", handle: "@user2", id: 2 },
    { name: "User3", handle: "@user3", id: 3 }
];
let tweets = []; // {id, userId, text, timestamp, likes: []}
let follows = [2, 3]; // Users you follow

function postTweet() {
    let text = document.getElementById('tweet-input').value;
    if (text.trim()) {
        tweets.unshift({
            id: Date.now(),
            userId: currentUser.id,
            text: text,
            timestamp: new Date().toLocaleString(),
            likes: []
        });
        document.getElementById('tweet-input').value = '';
        saveData();
        loadFeed();
    }
}

function loadFeed() {
    let feed = document.getElementById('tweets-feed');
    feed.innerHTML = '';
    let followedTweets = tweets.filter(t => follows.includes(t.userId) || t.userId === currentUser.id);
    followedTweets.forEach(tweet => {
        let user = users.find(u => u.id === tweet.userId);
        let div = document.createElement('div');
        div.className = 'tweet';
        div.innerHTML = `
            <img src="default-profile.jpg" class="profile-pic">
            <div>
                <strong>${user.name} \( {user.handle}</strong> <span> \){tweet.timestamp}</span>
                <p>${tweet.text}</p>
                <div class="actions">
                    <button onclick="likeTweet(\( {tweet.id})">Like ( \){tweet.likes.length})</button>
                    ${tweet.userId === currentUser.id ? `
                    <button onclick="editTweet(${tweet.id})">Edit</button>
                    <button onclick="deleteTweet(${tweet.id})">Delete</button>` : ''}
                </div>
            </div>`;
        feed.appendChild(div);
    });
}

function likeTweet(id) {
    let tweet = tweets.find(t => t.id === id);
    tweet.likes.push(currentUser.id); // Simple like
    saveData();
    loadFeed();
}

function deleteTweet(id) {
    tweets = tweets.filter(t => t.id !== id);
    saveData();
    loadFeed();
}

function editTweet(id) {
    let tweet = tweets.find(t => t.id === id);
    let newText = prompt("Edit tweet:", tweet.text);
    if (newText) {
        tweet.text = newText;
        saveData();
        loadFeed();
    }
}

function followUser(id) {
    if (!follows.includes(id)) follows.push(id);
    saveData();
    loadSuggestions();
}

function loadSuggestions() {
    // Simple suggestions
    let sug = document.getElementById('suggestions');
    sug.innerHTML = '';
    users.filter(u => u.id !== currentUser.id).forEach(u => {
        let div = document.createElement('div');
        div.innerHTML = `${u.name} \( {u.handle} <button onclick="followUser( \){u.id})">Follow</button>`;
        sug.appendChild(div);
    });
}

function saveData() {
    localStorage.setItem('tweets', JSON.stringify(tweets));
    localStorage.setItem('follows', JSON.stringify(follows));
}

function loadData() {
    if (localStorage.getItem('tweets')) tweets = JSON.parse(localStorage.getItem('tweets'));
    if (localStorage.getItem('follows')) follows = JSON.parse(localStorage.getItem('follows'));
}

// Call loadData() on page load
window.onload = () => { loadData(); loadFeed(); loadSuggestions(); };