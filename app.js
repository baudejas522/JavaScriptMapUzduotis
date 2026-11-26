const games = [
  { title: "Cyberpunk 2077", genre: "RPG", price: 59.99 },
  { title: "Baldur's Gate 3", genre: "RPG", price: 69.99 },
  { title: "The Witcher 3", genre: "RPG", price: 39.99 },
  { title: "Hades", genre: "Roguelike", price: 24.99 },
  { title: "Forza Horizon 5", genre: "Racing", price: 59.99 },
  { title: "Stardew Valley", genre: "Simulation", price: 14.99 },
  { title: "Hollow Knight", genre: "Action", price: 14.99 }
];


const getGamesByGenreWithDiscount = (games, genre, discountPercent) =>
{
    const names = games.map((game) =>
        {
            const discound = game.price * (discountPercent / 100) //discountas
            const newPrice = game.price - discound // Kaina su nuolaida

            return {title: game.title, genre : game.genre,  price: Number(newPrice.toFixed(2))} //Number kad be " ". to fixed 2 po kablelio
        });
    
    const nameGenre = names.filter((game) => 
        {
            return game.genre.toLowerCase()  === genre.toLowerCase() // to lower case kad nesvarbu mazosios ar didziosios
        })

    const full = nameGenre.map((fullGame) =>
        {
            return `${fullGame.title} - ${fullGame.genre} - ${fullGame.price}` // naujas zaidimu masyvas
        })
        return full
}

console.log(getGamesByGenreWithDiscount(games, "rpg", 20)) 