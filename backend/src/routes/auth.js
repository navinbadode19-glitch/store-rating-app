const router = require('express').Router();
const authCtrl = require('../controllers/authController');
const verifyToken = require('../middleware/verifyToken');
const allowRoles = require('../middleware/allowRoles');
const validate = require('../middleware/validate');
const { registerSchema, loginSchema, changePasswordSchema } = require('../validators/schemas');

<<<<<<< HEAD
// Public
router.post('/register', validate(registerSchema), authCtrl.register);
router.post('/login', validate(loginSchema), authCtrl.login);

// Authenticated
router.put('/password', verifyToken, allowRoles('user', 'owner'), validate(changePasswordSchema), authCtrl.changePassword);
=======
router.post('/register', validate(registerSchema), authCtrl.register);
router.post('/login', validate(loginSchema), authCtrl.login);

router.put(
  '/password',
  verifyToken,
  allowRoles('user', 'owner'),
  validate(changePasswordSchema),
  authCtrl.changePassword
);
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb

module.exports = router;
