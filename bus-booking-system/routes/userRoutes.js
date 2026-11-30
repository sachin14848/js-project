const express = require('express');
const {createUser, deleteUser, getAllUsers, getUserByUserId, updateUser} = require('../controllers/userControllers');

const router = express.Router();

router.post('/', createUser);
router.get('/', getAllUsers);
router.get('/:userId', getUserByUserId);
router.put('/:userId', updateUser);
router.delete('/:userId', deleteUser);



module.exports = router;