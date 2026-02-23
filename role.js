const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser());

app.get('/loginAdmin', (req, res) => {
    res.cookie('role', 'Admin', {
        httpOnly: true,
        maxAge: 1000 * 60 * 60
    });
    res.send('Admin LoggedIn');
});

app.get('/loginClient', (req, res) => {
    res.cookie('role', 'Client', {
        httpOnly: true,
        maxAge: 1000 * 60 * 60
    });
    res.send('Client LoggedIn');
});

app.get('/dashboard', (req, res) => {
    const role = req.cookies.role;

    if (role === 'Admin') {
        res.send('Welcome Admin');
    } else if (role === 'Client') {
        res.send('Welcome Client');
    } else {
        res.status(401).send('Unauthorised');
    }
});

app.get('/logout', (req, res) => {
    res.clearCookie('role');
    res.send('Session Destroyed');
});

app.listen(3099, () => console.log('Server running on port 3099'));