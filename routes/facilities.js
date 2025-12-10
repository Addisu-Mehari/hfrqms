const router = require("express").Router();
const { 
  createFacility, 
  getFacilities, 
  getFacilityById,
  updateFacility, 
  deleteFacility 
} = require("../controllers/facilityController");

router.post("/", createFacility);
router.get("/", getFacilities);
router.get("/:id", getFacilityById);
router.put("/:id", updateFacility);
router.delete("/:id", deleteFacility);

module.exports = router;