const express = require('express');
const app = express();
app.get('/', (req, res) => res.type('text').send('Garden open app, version 1'));
app.listen(process.env.PORT || 3000);
