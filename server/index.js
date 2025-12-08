const express = require('express');
const cors = require('cors');
const axios = require('axios');
const cheerio = require('cheerio');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper function to extract price from string
const extractPrice = (priceStr) => {
    if (!priceStr) return null;
    // Remove non-numeric characters except dot
    const cleanPrice = priceStr.replace(/[^\d.]/g, '');
    return cleanPrice ? parseFloat(cleanPrice) : null;
};

// Scrape Amazon
const scrapeAmazon = async (url) => {
    try {
        const { data } = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            }
        });
        const $ = cheerio.load(data);

        // Common Amazon price selectors
        // Common Amazon price selectors (ordered by specificity)
        const selectors = [
            '#corePriceDisplay_desktop_feature_div .a-price-whole',
            '#corePrice_feature_div .a-price-whole',
            '#apex_desktop .a-price-whole',
            '#priceblock_ourprice',
            '#priceblock_dealprice',
            '.a-price.a-text-price.a-size-medium .a-offscreen'
        ];

        let price = null;
        for (const selector of selectors) {
            const element = $(selector).first();
            if (element.length) {
                const text = element.text();
                price = extractPrice(text);
                if (price) {
                    console.log(`Found price ${price} using selector: ${selector}`);
                    break;
                }
            }
        }

        return price;
    } catch (error) {
        console.error('Amazon scraping error:', error.message);
        return null;
    }
};

// Scrape Flipkart
const scrapeFlipkart = async (url) => {
    try {
        const { data } = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });
        const $ = cheerio.load(data);

        // Common Flipkart price selectors
        const selectors = [
            '._30jeq3._16Jk6d', // Common class for price
            '._30jeq3',
            '.CEmiEU ._25b18c ._30jeq3'
        ];

        let price = null;
        for (const selector of selectors) {
            const element = $(selector).first();
            if (element.length) {
                price = extractPrice(element.text());
                if (price) break;
            }
        }

        return price;
    } catch (error) {
        console.error('Flipkart scraping error:', error.message);
        return null;
    }
};

app.post('/api/scrape', async (req, res) => {
    const { url, platform } = req.body;

    if (!url || !platform) {
        return res.status(400).json({ error: 'URL and platform are required' });
    }

    let price = null;
    if (platform.toLowerCase() === 'amazon') {
        price = await scrapeAmazon(url);
    } else if (platform.toLowerCase() === 'flipkart') {
        price = await scrapeFlipkart(url);
    } else {
        return res.status(400).json({ error: 'Unsupported platform' });
    }

    if (price !== null) {
        res.json({ price, platform });
    } else {
        res.status(500).json({ error: 'Failed to scrape price' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
