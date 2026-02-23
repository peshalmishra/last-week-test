const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser());

app.get('/visit', (req, res) => {
    let count = req.cookies.visitCount ? parseInt(req.cookies.visitCount) : 0;
    count += 1;

    res.cookie('visitCount', count, {
        maxAge: 1000 * 60 * 60 * 24, 
        httpOnly: true
    });

    res.json({ message: `You have visited this page ${count} times` });
});

app.get('/reset', (req, res) => {
    res.clearCookie('visitCount');
    res.json({ message: "Visit count reset" });
});

app.listen(3010, () => console.log('Server running on port 3010'));