const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        type: String,
        default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSSCWIFBV6x5MlYBwomks5xY-yETzE_cLMTuX4V0gLYA&s=10",
        set: (v) =>
            v === "" ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSSCWIFBV6x5MlYBwomks5xY-yETzE_cLMTuX4V0gLYA&s=10" : v,
    },
    price: {
        type: Number,
        min: 0,
        required: true,
    },
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }

});


const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;