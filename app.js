const express = require('express')
const app = express()
const PORT = 3020
const path = require('path')
const root = path.join(__dirname, 'public')

// Middleware to serve static files
app.use(express.static('public'))

// Jokes array
const jokes = [
    { id: 1, joke: "Why did the scarecrow win an award?", punchline: "Because he was outstanding in his field." },
    { id: 2, joke: "Why did the bicycle fall over?", punchline: "Because it was two-tired." },
    { id: 3, joke: "Why don’t skeletons fight each other?", punchline: "They don’t have the guts." },
    { id: 4, joke: "What do you call fake spaghetti?", punchline: "An impasta." },
    { id: 5, joke: "Why can’t your nose be 12 inches long?", punchline: "Because then it would be a foot." },
    { id: 6, joke: "Why did the math book look sad?", punchline: "Because it had too many problems." },
    { id: 7, joke: "Why did the golfer bring two pairs of pants?", punchline: "In case he got a hole in one." },
    { id: 8, joke: "Why don’t eggs tell jokes?", punchline: "Because they might crack up." },
    { id: 9, joke: "Why did the computer go to the doctor?", punchline: "Because it caught a virus." },
    { id: 10, joke: "Why did the tomato turn red?", punchline: "Because it saw the salad dressing." },
    { id: 11, joke: "Why did the coffee file a police report?", punchline: "It got mugged." },
    { id: 12, joke: "Why did the cookie go to the hospital?", punchline: "Because it felt crummy." }
];

app.use(express.json())

// Routes
app.get('/', (req, res) => {
    res.send('index.html', { root})
})

app.get('/api/v1/jokes', (req, res) => {
    res.json(jokes)
});

app.get('/api/v1/jokes/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * jokes.length)
    res.json(jokes[randomIndex]);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
