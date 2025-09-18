const axios = require('axios');

const PIXABAY_KEY = process.env.PIXABAY_KEY;

const PIXABAY_URL = `https://pixabay.com/api/?key=${PIXABAY_KEY}`;
exports.getImages = async (req, res) => {
    try {
        const { page = 1, category = '', sortBy } = req.query;

        let pixabayApiUrl = `${PIXABAY_URL}&per_page=9&page=${page}`;

        if (category && category !== 'all') {
            pixabayApiUrl += `&q=${encodeURIComponent(category)}`;
        }

            if (sortBy) {
            if (sortBy === 'downloads') {
                pixabayApiUrl += `&order=popular`; 
            } else if (sortBy === 'date') {
                pixabayApiUrl += `&order=latest`; 
            }
        }

        const pixabayResponse = await axios.get(pixabayApiUrl);
        const images = pixabayResponse.data.hits;

        res.status(200).json({ hits: images });

    } catch (error) {
        console.error("Error fetching from Pixabay API:", error.message);
        res.status(500).json({ message: "Failed to fetch images from Pixabay API." });
    }
};

