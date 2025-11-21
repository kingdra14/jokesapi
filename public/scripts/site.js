(async () => {
    const p = document.querySelector('p')
const btnJoke = document.querySelector('#jokeBtn')
    btnJoke.addEventListener('click', async () => {
        const res =  await fetch('/api/v1/jokes/random')
        const data = await res.json()
        p.textContent = `${data.joke} - ${data.punchline}`
    })

})()
