const express = require('express');
const app = express();
const cors = require('cors');  // Import the cors package

// Enable CORS for specific origins (for development, allow localhost:4000)
app.use(cors({
    origin: [
        'http://localhost:8080',   // NGINX frontend
        'http://localhost:4000'
    ],  // Allow only frontend on localhost:4000 (for security)
    methods: ['GET', 'POST', 'OPTIONS'],  // Allowed methods
    allowedHeaders: ['Content-Type', 'Authorization'], // ✅ Added Authorization header
}));

app.use(express.json()); // Parses incoming JSON requests
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded data

const port = 3000;

const mainListingRoute = require('./routes/mainListingRoute');
const homePageListingRoute = require('./routes/homepgeListingRoute');
const detailPageRoute = require('./routes/detailPageRoute');
const attributeItemRoute = require('./routes/attributeItemRoute');
const categoryRoute = require('./routes/categoryRoute');
const locationRoute = require('./routes/locationRoute');
const iconicLocationRoute = require('./routes/iconicLocationRoute');
const authenticateRoute = require('./routes/authRoute');
const bookingMasterRoute = require('./routes/bookingMasterRoute');
const userBookingsRoute = require('./routes/userBookingsRoute');
const paramsAttachRoute = require('./routes/paramsAttachRoute');

////Main listing route
app.use('/api/listing_result_with_filter_activated', mainListingRoute);
////Home page listing items
app.use('/api/home_page_listing_items', homePageListingRoute);
////Detail page route
app.use('/api/detail_page_data', detailPageRoute);
////Filter based on category
app.use('/api/sub_category_based_filter', attributeItemRoute);
////Category based sub category
app.use('/api/sub_category_based_category', categoryRoute);
////The location search result
app.use('/api/location_search_result', locationRoute);
////The iconic location
app.use('/api/the_ad_based_iconic_places', iconicLocationRoute);
////login refresh and logout here
app.use('/api/authentication_here', authenticateRoute);
////Get pricing info only by selection
app.use('/api/the_reserve_worker', bookingMasterRoute);
////Get user bookings
app.use('/api/user_bookings_with_filter', userBookingsRoute);
////Listing page params
app.use('/api/listing_page_params_data', paramsAttachRoute);
////

app.listen(port, () => {});
