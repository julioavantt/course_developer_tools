fetch("https://pokeapi.co/api/v2/pokemon/ditto")
  .then((resp) => resp.json())
  .then((data) => console.log(data));
