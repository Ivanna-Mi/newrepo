fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    const userDiv = document.getElementById("user");
    userDiv.innerHTML = `
      <h2>${data.name}</h2>
      <p>Email: ${data.email}</p>
      <p>Phone: ${data.phone}</p>
      <p>Website: ${data.website}</p>
    `;
  })
  .catch((error) => {
    console.log("Fetch error:", error);
  });