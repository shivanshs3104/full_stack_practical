const router = require('express').Router();

router.get('/movies', (req, res) => {
    res.send('List of movies');
});

router.get('/movie/new', (req, res) => {
    res.send('Add a new movie');
});

router.post('/movie', (req, res) => {
    const newMovie = req.body;
    res.status(201).send(newMovie);
});

router.get('/movies/:id', (req, res) => {
    const movieId = req.params.id;
    res.send(`Details of movie with ID: ${movieId}`);
});

router.put('/movies/:id', (req, res) => {
    const movieId = req.params.id;
    const updatedMovie = req.body;
    res.send(`Updated movie with ID: ${movieId}`);
});

router.delete('/movies/:id', (req, res) => {
    const movieId = req.params.id;
    res.send(`Deleted movie with ID: ${movieId}`);
});