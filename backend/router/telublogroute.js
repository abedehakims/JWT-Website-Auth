const requireAuth = require("../middleware/requireAuth");
// Route authentication first
router.user(requireAuth);

// Make card for accept the user request
router.get("/payment", showPaymentDetail);

router.get("/cart", showCart);