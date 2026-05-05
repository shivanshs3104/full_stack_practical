const app = require(express)();
const cors = require('cors');
const bodyParser = require('body-parser');

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/api', require('./route/route'));


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});