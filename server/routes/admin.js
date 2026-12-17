const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');

const adminLayout = '../views/layouts/admin';

/**
 * GET /
 * Admin page route
 */

router.get('/admin', async (req, res) => {
  try {
    const locals = {
        title: "admin",
        description: "Free Blog App"
      }


    res.render('admin/index', { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
});

/**
 * POST /
 * Admin page login
 */

router.post('/admin', async (req, res) => {
    try {
        const { username, password } = req.body;

        if(req.body.username === 'admin' && req.body.password === 'password')
            res.send("you are logged in");
        else
            res.send("wrong username or password");
        res.redirect('/admin');
    } catch (error) {
        console.log(error);
    }
});


/**
 * POST /
 * Admin register
 */

router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        if(req.body.username === 'admin' && req.body.password === 'password')
            res.send("you are logged in");
        else
            res.send("wrong username or password");
        res.redirect('/admin');
    } catch (error) {
        console.log(error);
    }
});


module.exports = router;