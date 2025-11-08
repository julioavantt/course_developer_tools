if ("serviceWorker" in navigator) {
 navigator.permissions
  .query({ name: "periodic-background-sync" })
  .then(({ state }) => console.log(state));
}
