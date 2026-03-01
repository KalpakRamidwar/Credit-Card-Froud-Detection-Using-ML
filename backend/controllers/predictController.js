const axios = require('axios');

exports.predictTransaction = async (req, res) => {
  try {
    const response = await axios.post(`${process.env.ML_URL}/predict`, req.body);
    res.json(response.data);
  } catch (error) {
    console.error("Prediction error:", error.message);
    res.status(500).json({ error: "Prediction failed" });
  }
};

// Single transaction prediction with JSON body
exports.predictSingleTransaction = async (req, res) => {
  try {
    const transactionData = req.body;
    console.log("Received single transaction data:", transactionData);
    
    const response = await axios.post(`${process.env.ML_URL}/predict-single`, transactionData, {
      headers: { 'Content-Type': 'application/json' }
    });
    
    res.json(response.data);
  } catch (error) {
    console.error("Single prediction error:", error.message);
    res.status(500).json({ error: "Single transaction prediction failed" });
  }
};
