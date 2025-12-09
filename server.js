const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

const basePath = '/web2-lab4';

app.use(basePath, express.static(path.join(__dirname, 'public')));

app.get(basePath, (req, res) => {
    console.log(path.join(__dirname, 'public'))
    console.log("aaa")
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(path.join(__dirname, 'public'))
    console.log(`Server running at on port: ${PORT}`);
});
