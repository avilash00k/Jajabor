Jajabor

Jajabor is an end to end vacation rental platform inspired by Airbnb, where users can explore accommodation listings, create their own properties, manage listings, and share their experiences through reviews, providing an interactive platform connecting property owners and travelers.

Built using the MERN-related JavaScript ecosystem, with Express.js, MongoDB, Mongoose, and EJS. This project gave me practical experience in backend development, database management, server side validation and building dynamic web applications.

## Features

### Property Listings
- Browse all available accommodation listings.
- View detailed information about individual properties.
- Create new listings with titles, descriptions, prices, locations, and countries.
- Upload multiple property images.
- Edit and delete your own listings.
- View property locations through interactive maps.
- Each listing is associated with its respective owner.

### User Authentication & Authorization
- User registration and login functionality.
- Secure authentication using Passport.js and Passport-Local.
- Password hashing for secure credential storage.
- Persistent login sessions.
- Protected routes that require authentication.
- Authorization checks to ensure users can modify only their own listings.

### Reviews & Ratings
- Users can leave reviews on property listings.
- Submit ratings and written feedback.
- Display reviews alongside individual listings.
- Delete reviews with ownership based authorization.
- Each review is associated with its respective author.

### Interactive Maps
- Integrated Mapbox for displaying property locations.
- Interactive maps on individual listing pages.
- Location markers for properties.
- Geographic coordinates stored with listings.
- Map positioning based on the listing's longitude and latitude.

### Image Uploads
- Integrated Cloudinary for cloud-based image storage.
- Multiple image uploads using Multer and Multer Storage Cloudinary.
- Store image URLs and filenames in MongoDB.
- Display uploaded images dynamically on listing pages.

### Backend & Validation
- RESTful routing using Express Router.
- MongoDB database integration using Mongoose.
- Server side validation using Joi.
- Custom middleware for authentication and authorization.
- Centralized error handling.
- Flash messages for success and error notifications.

### User Interface
- Responsive layouts using Bootstrap.
- Server side rendering with EJS.
- Reusable EJS layouts and partials.
- Dynamic listing cards and individual listing pages.
- Interactive navigation and user feedback.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Application logic |
| Bootstrap | Responsive UI |
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modelling |
| EJS | Server-side templating |
| Passport.js | Authentication |
| Passport-Local | Local authentication strategy |
| Joi | Data validation |
| Multer | File upload handling |
| Cloudinary | Image storage |
| Mapbox | Interactive maps |
| connect-mongo | Session storage |
| express-session | Session management |
| connect-flash | Flash notifications |
| method-override | HTTP method overriding |

## Getting Started

Follow these steps to run Jajabor locally.

<<<<<<< HEAD

Getting Started

Follow these steps to run Jajabor locally.

Prerequisites
=======
### Prerequisites
>>>>>>> 0cbd49d6a848792c8c477824e4bb37d111dedcba

Make sure you have installed:

- Node.js
- MongoDB
- Git
- A Cloudinary account
- A Mapbox account

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd Jajabor
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory and configure the required environment variables.

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token
```

Make sure to use the exact environment variable names expected by your configuration files.

### 4. Initialize the Database (Optional)

If you want to populate the database with the provided sample listings, execute:

```bash
node init/index.js
```

Warning: The initialization script clears existing listings before inserting sample data. Do not execute it if you want to preserve your existing listings.

### 5. Start the Application

Run the application using:

```bash
node app.js
```

Alternatively, if Nodemon is installed:

```bash
npx nodemon app.js
```

Open your browser and navigate to:

```text
http://localhost:8080
```

## Security

<<<<<<< HEAD
Security

=======
>>>>>>> 0cbd49d6a848792c8c477824e4bb37d111dedcba
Jajabor implements several security measures:

- Password hashing through Passport-Local-Mongoose.
- Authentication middleware for protected routes.
- Authorization checks for listing ownership.
- Review ownership verification.
- Server side validation using Joi.
- Session management and persistent session storage.
- Environment variables for sensitive credentials.

## Future Improvements

<<<<<<< HEAD
Future Improvements

=======
>>>>>>> 0cbd49d6a848792c8c477824e4bb37d111dedcba
Potential enhancements to make Jajabor an even more comprehensive vacation rental platform:

- Booking and reservation management.
- Online payment integration.
- Advanced search and filtering.
- Host and guest messaging.
- Wishlist and saved listings.
- User profile customization.
- Booking history and trip management.
- Availability calendars.
