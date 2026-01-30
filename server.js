const express = require('express');
const app = express();

require('./data/mongo');

app.use(express.json());

const router = require('./router/router');
app.use('/students', router);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});