const router = require("express").Router();
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateParcel = require("../middleware/validateParcel");
const parcels = require("../controllers/parcelController");

router.post("/", authGuard, authorize("customer"), validateParcel, parcels.bookParcel);
router.get("/my", authGuard, authorize("customer"), parcels.myParcels);
router.patch("/:id/cancel", authGuard, parcels.cancelParcel); // ownership checked in controller
router.patch("/:id/status", authGuard, authorize("agent"), parcels.advanceStatus);

module.exports = router;
