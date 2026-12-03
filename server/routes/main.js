const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

/**
 * GET /
 * Home page route
 */


// Routes
router.get('', async (req, res) => {

    try {
      const locals = {
        title: "Blog App",
        description: "Free Blog App"
      }

      let perPage = 5;
      let page = req.query.page || 1;
      
      const data = await Post.aggregate([
        { $sort: { createdAt: -1 } },
        { $skip: (page - 1) * perPage },
        { $limit: perPage }
      ]);

      const count = await Post.countDocuments();
      const nextPage = parseInt(page) + 1;
      const hasNextPage = nextPage <= Math.ceil(count / perPage);
      const prevPage = parseInt(page) - 1;

      res.render('index', { 
        locals, data, currentPage: parseInt(page), hasNextPage, nextPage, prevPage 
      });

    } catch (error) {
        console.log( error);
    }

});

router.get('/about', (req, res) => {
  res.render('about');
});

router.get('/contact', (req, res) => {
  res.render('contact');
});

module.exports = router;



/* function insertPostData () {
  Post.insertMany([
    {
      title: 'First Post',
      body: 'This is the body of the first post.'
    },
    {
      title: 'Second Post',
      body: 'This is the body of the second post.'
    }
  ])
}
insertPostData(); */
