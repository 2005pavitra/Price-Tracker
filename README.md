# Price Tracker - E-commerce

A full-stack application for tracking product prices on Amazon and Flipkart. Get real-time price updates and browser notifications when prices drop below your desired amount!

## Features

- ✅ **Real-time Scraping**: Fetches live prices from Amazon and Flipkart URLs.
- ✅ **Backend Service**: Dedicated Express server for robust scraping using Cheerio.
- ✅ **Price Tracking**: Monitor current price vs desired price.
- ✅ **Alerts**: Browser notifications when price drops.
- ✅ **Modern UI**: Built with React, Vite, and responsive CSS.
- ✅ **Persistence**: Saves tracked products in local storage.

## Tech Stack

- **Frontend**: React, Vite, React Router, Axios, Toastify
- **Backend**: Node.js, Express, Cheerio (for scraping), Axios

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/price-tracker-ecommerce.git
   cd price-tracker-ecommerce
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

### Running the Application

You need to run **both** the frontend and the backend servers.

1. **Start the Backend Server**
   ```bash
   npm run server
   ```
   *The server runs on http://localhost:5000*

2. **Start the Frontend** (in a new terminal)
   ```bash
   npm run dev
   ```
   *The frontend runs on http://localhost:3000*

## Usage

1. Open http://localhost:3000 in your browser.
2. Click **Add Product**.
3. Copy a product URL from Amazon or Flipkart.
4. Paste the URL, enter the Name, select the Platform, and set your Desired Price.
5. Click **Add**. The app will scrape the current price.
6. To update prices later, click **Check Price** on the dashboard.

## API Endpoints

- `POST /api/scrape` - Scrapes price from a given URL.
  - Body: `{ "url": "...", "platform": "amazon|flipkart" }`

## License

MIT
