const router = require('express').Router();
const auth = require('../middleware/auth');
const {
  getRules,
  createRule,
  updateRule,
  deleteRule,
} = require('../controllers/ruleController');

router.use(auth);
router.get('/', getRules);
router.post('/', createRule);
router.put('/:id', updateRule);
router.delete('/:id', deleteRule);

module.exports = router;


