const router = require('express').Router();
const adminCtrl = require('../controllers/adminController');
const verifyToken = require('../middleware/verifyToken');
const allowRoles = require('../middleware/allowRoles');
const validate = require('../middleware/validate');
const { addUserSchema, addStoreSchema } = require('../validators/schemas');

<<<<<<< HEAD
// All admin routes require admin role
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
router.use(verifyToken, allowRoles('admin'));

router.get('/dashboard', adminCtrl.dashboard);

<<<<<<< HEAD
// Users
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
router.post('/users', validate(addUserSchema), adminCtrl.addUser);
router.get('/users', adminCtrl.listUsers);
router.get('/users/:id', adminCtrl.getUserDetails);

<<<<<<< HEAD
// Stores
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
router.post('/stores', validate(addStoreSchema), adminCtrl.addStore);
router.get('/stores', adminCtrl.listStores);

module.exports = router;
