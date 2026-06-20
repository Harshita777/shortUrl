const express = require('express');
const useRouter = require('./routes/url')
const { connectDB } = require('./connect')
const URL = require('./models/url')
const app = express();
const port = 8000



connectDB('mongodb://localhost:27017/short-url').then(() => console.log('Database connected successfully'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/url', useRouter)
app.listen(port, (req, res) => {
    console.log(`App is running on port ${port}`);

})
