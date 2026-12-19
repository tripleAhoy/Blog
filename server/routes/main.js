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
        locals, data, currentPage: parseInt(page), hasNextPage, nextPage, prevPage,
        currentRoute: '/'
      });

    } catch (error) {
        console.log( error);
    }

});

/**
 * GET /
 * Posts :id
 */

router.get('/post/:id', async (req, res) => {
  try {
    let slug = req.params.id;
  
    const data = await Post.findById({_id: slug});

    const locals = {
      title: data.title,
      description: "Free Blog App",
      currentRoute: `/post/${slug}`
    }

    res.render('post', { locals, data });
  } catch (error) {
    console.log(error);
  }
});


/**
 * POST/
 * Posts = searchTerm
 */

router.post('/search', async (req, res) => {
  try {
    const locals = {
      title: "Search",
      description: "Free Blog App."
    }

    let searchTerm = req.body.searchTerm;
    const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9]/g, "")

    const data = await Post.find({
      $or: [
        { title: { $regex: new RegExp(searchNoSpecialChar, 'i') }},
        { body: { $regex: new RegExp(searchNoSpecialChar, 'i') }}
      ]
    });

    
    res.render('search', { locals, data });
  } catch (error) {
    console.log(error);
  }

});


/**
 * GET/
 * About page
 */

router.get('/about', (req, res) => {
  res.render('about', {
    currentRoute: '/about'
  });
});



/**
 * GET/
 * Contact page
 */


router.get('/contact', (req, res) => {
  res.render('contact', {
    currentRoute: '/contact'
  });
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
