



const token = localStorage.getItem("token");


fetch("http://localhost:5000/api/auth/dashboard", {
  method: "GET",
  headers: {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json"
  }
})
  .then(res => res.json())
  .then(data => console.log(data));