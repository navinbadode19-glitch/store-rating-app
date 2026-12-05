const router = require('express').Router();
const storeCtrl = require('../controllers/storeController');
const verifyToken = require('../middleware/verifyToken');
const allowRoles = require('../middleware/allowRoles');
const validate = require('../middleware/validate');
const { ratingSchema } = require('../validators/schemas');

<<<<<<< HEAD
// All store routes require logged-in user role
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
router.use(verifyToken, allowRoles('user'));

router.get('/', storeCtrl.listStores);
router.post('/:id/rating', validate(ratingSchema), storeCtrl.submitRating);
router.put('/:id/rating', validate(ratingSchema), storeCtrl.updateRating);

module.exports = router;
