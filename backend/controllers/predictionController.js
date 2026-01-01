export const getAQIPrediction = async (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({ message: "City is required" });
    }

    res.status(200).json({
      city,
      aqi: 95,
      source: "mock",
      pollutants: {
        pm25: 40,
        pm10: 60,
        no2: 25,
        so2: 10,
        co: 0.9,
      },
      historical: [
        { date: "Day 1", aqi: 85 },
        { date: "Day 2", aqi: 90 },
        { date: "Day 3", aqi: 92 },
        { date: "Day 4", aqi: 95 },
        { date: "Day 5", aqi: 93 },
        { date: "Day 6", aqi: 97 },
        { date: "Day 7", aqi: 94 },
      ],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
