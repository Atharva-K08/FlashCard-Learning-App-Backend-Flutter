const app = require("./app");

const PORT = process.env.PORT ;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`at: http://localhost:${PORT}/`);
});