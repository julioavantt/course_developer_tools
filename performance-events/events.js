const fn = () => {
  for (let i = 0; i < 10_000; i++) console.log(i);
};

const fn2 = () => {
  fetch("https://pokeapi.co/api/v2/pokemon/ditto");
};
