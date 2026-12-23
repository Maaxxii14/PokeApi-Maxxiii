const namePokemon = document.getElementById("name__pokemon");

const imgPokemon = document.getElementById("img__pokemon");

const peticionApi = async () => {

    const peticionGet = await fetch("https://pokeapi.co/api/v2/pokemon/charmander");


    const datosPokemon = await (await peticionGet).json();


    console.log(datosPokemon.sprites.other.dream_world.front_default);

    const ImagenCharmander = datosPokemon.sprites.other.dream_world.front_default;
    const nombreCharmander = datosPokemon.name;

    namePokemon.textContent = nombreCharmander;
    imgPokemon.src = ImagenCharmander;

}
peticionApi();