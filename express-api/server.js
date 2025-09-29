const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Mock dealer data
const dealers = [
  {
    id: 1,
    name: "Auto World",
    state: "Kansas",
    reviews: ["Great service!", "Friendly staff"]
  },
  {
    id: 2,
    name: "CarHub",
    state: "Texas",
    reviews: ["Good prices", "Quick paperwork"]
  }
];

// get all dealers
app.get("/dealerships", (req, res) => {
  res.json(dealers);
});

// get dealer by id
app.get("/dealership/:id", (req, res) => {
  const dealer = dealers.find(d => d.id == req.params.id);
  res.json(dealer || {});
});

// get dealers by state
app.get("/dealerships/state/:state", (req, res) => {
  const filtered = dealers.filter(d => d.state.toLowerCase() === req.params.state.toLowerCase());
  res.json(filtered);
});

// get reviews by dealer id
app.get("/reviews/:id", (req, res) => {
  const dealer = dealers.find(d => d.id == req.params.id);
  res.json(dealer ? dealer.reviews : []);
});

app.listen(3000, () => console.log("🚀 Express API running on http://localhost:3000"));
