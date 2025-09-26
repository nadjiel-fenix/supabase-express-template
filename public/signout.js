fetch("http://localhost:3001/signout", {
  method: "post",
})
  .then((res) => res.json().then(console.log))
  .catch(console.error);
