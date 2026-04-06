import app from "./app.js";
import dotenv from "dotenv";
import authRoutes from "./authRoutes/authRoutes.js";



const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


app.get("/", (req, res) => {
  res.send("Welcome to JWT Auth API");
});



app.use("/api/auth", authRoutes);
