let apiKey = "1162c4ecb369301b1a3db13d51fb8b18"
let img_url = "https://image.tmdb.org/t/p/original"
let movieContainer = document.querySelector(".container .movie");

const fetchMovies = async () => {
    try {
        const response = await fetch(`https://api.themoviedb.org/3/trending/all/week?api_key=${apiKey}`)
        const data = await response.json()
        console.log(data.results)
        data.results.forEach((movie)=> {
            movieContainer.innerHTML += `
            <div class="card">
                <img src=${img_url}${movie.poster_path} alt=${movie.name} class="card-img-top"> 
                <div class="card-body">
                    <h3>${movie.name}</h3>
                    <p>${movie.overview}</p>
                </div>
            </div>
        `
        })
    } catch(error) {
        console.error(error)
    }
}

fetchMovies()

new typed("#typed", {
    strings : ["My name is Kevin", "I am a fullstack developer", "I love coding"]
})
