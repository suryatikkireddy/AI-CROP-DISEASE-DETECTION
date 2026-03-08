const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Mock Disease Database
const diseases = [
    { id: 'paddy_blight', name: 'Bacterial Leaf Blight', telugu: 'బాక్టీరియల్ లీఫ్ బ్లైట్' },
    { id: 'paddy_brown_spot', name: 'Brown Spot', telugu: 'బ్రౌన్ స్పాట్' },
    { id: 'tomato_leaf_curl', name: 'Tomato Leaf Curl', telugu: 'టొమాటో ఆకు ముడత వ్యాధి' },
    { id: 'cotton_boll_rot', name: 'Cotton Boll Rot', telugu: 'పత్తి కాయ కుళ్లు వ్యాధి' }
];

// Analysis Endpoint
app.post('/api/analyze', (req, res) => {
    console.log('Analysis request received');

    // Simulate AI processing delay
    setTimeout(() => {
        const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
        res.json({
            status: 'success',
            result: randomDisease,
            timestamp: new Date().toISOString()
        });
    }, 2000);
});

// Weather Endpoint
app.get('/api/weather', (req, res) => {
    res.json({
        temp: 32,
        condition: 'Sunny',
        teluguCondition: 'ఎండగా ఉంటుంది',
        forecast: 'రాబోయే 3 రోజుల్లో వర్షం సూచన లేదు.'
    });
});

app.listen(port, () => {
    console.log(`AgroDoctor Backend running at http://localhost:${port}`);
});
