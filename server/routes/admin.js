const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const adminLayout = '../views/layouts/admin';
const jwtSecret = process.env.JWT_SECRET;


/**
 * GET /
 * Admin check login
 */

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, jwtSecret);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}; 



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

        const user = await User.findOne({ username });

        if(!user) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }

        const token = jwt.sign({ userId: user._id}, jwtSecret );
        res.cookie('token', token, { httpOnly: true });

        res.redirect('/dashboard');

    } catch (error) {
        console.log(error);
    }
});


/**
 * GET /
 * Admin dashboard
 */

router.get('/dashboard', authMiddleware, async (req, res) => {
    try {
        const locals = {
            title: "dashboard",
            description: "Free Blog App"
        }

        const data = await Post.find();
         res.render('admin/dashboard', {
            locals, 
            data
         });

    } catch (error) {
        console.log(error);
    }
});


/**
 * GET /
 * Admin create new post
 */




/**
 * POST /
 * Admin register
 */

router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        try {
            const user = await User.create({ username, password:hashedPassword });
            res.status(201).json({ message: 'User Created', user });
        } catch (error) {
            if(error.code === 11000) {
                res.status(409).json({message: 'user already in use'});
            }
            res.status(500).json({ message: 'Internal server error'});
        }

    } catch (error) {
        console.log(error);
    }
});


module.exports = router;