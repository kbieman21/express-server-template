const express = require('express');
const {getAllUsers, getUserbyId} = require('../controllers/userController')



// Router
const userRouter = express.Router();


/**
 * GET /api/user
 */
// userRouter.get('/', (req, res)=>{
//     res.send('sending all users...')
// })

userRouter.get('/', getAllUsers);

/**
 * GET /api/user/:id
 */
// userRouter.get('/:id', ()=>{ // for clearance /user is already in server.js http://localhost:4000/user/id
//     res.send(`Data for user: ${req.params.id}`)
// })

userRouter.get('/:id', getUserbyId);

module.exports = userRouter;