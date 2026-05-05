const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const movieSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    releaseDate:{
        type: Date,
        required: true
    },
    director: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 0,
        max: 10
    },
    review: {
        type: String,
        required: false
    }   
});

module.exports = mongoose.model('Movie', movieSchema);