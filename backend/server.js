import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const data = {
  "560001": ["Bangalore GPO", "Shanthinagar", "Cubbon Road"],
  "560002": ["Bangalore City", "Avenue Road", "Chamarajpet"],
  "560003": ["Malleswaram", "Vyalikaval"],
  "560004": ["Basavanagudi", "NR Colony"],
  "560005": ["Fraser Town", "Cleveland Town"],
  "560008": ["Indiranagar", "Domlur"],
  "560009": ["Rajajinagar"],
  "560010": ["Rajajinagar H.O."],
  "560011": ["Jayanagar"],
  "560025": ["Richmond Town", "Langford Town"],
  "560034": ["Koramangala"],
  "560037": ["Marathahalli"],
  "560038": ["Indiranagar"],
  "560040": ["Vijayanagar"],
  "560043": ["Banaswadi"],
  "560066": ["Whitefield"],
  "560068": ["Bommanahalli"],
  "560076": ["Bannerghatta Road"],
  "560078": ["JP Nagar"],
  "560100": ["Electronic City"]
};

app.get("/api/pincode/:pincode", (req, res) => {
  const pincode = req.params.pincode;
  if (!/^\d{6}$/.test(pincode)) {
    return res.status(400).json({ error: "Enter a valid 6-digit pincode." });
  }
  res.json({ pincode, areas: data[pincode] || [] });
});

app.get("/api/pincodes", (_req, res) => {
  res.json(data);
});

app.listen(3000, () => console.log("API running on http://localhost:3000"));
