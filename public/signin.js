fetch("http://localhost:3001/signin", {
  method: "post",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email: "daniel@fenixtecnologia.info",
    password: "4mbul4b",
  }),
})
  .then((res) => res.json().then(console.log))
  .catch(console.error);
