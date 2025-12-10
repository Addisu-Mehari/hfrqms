const router = require("express").Router();
const { 
  createReport, 
  getReports, 
  getReportById,
  updateReport, 
  deleteReport,
  getReportsByFacility 
} = require("../controllers/reportController");

router.post("/", createReport);
router.get("/", getReports);
router.get("/:id", getReportById);
router.get("/facility/:facilityId", getReportsByFacility);
router.put("/:id", updateReport);
router.delete("/:id", deleteReport);

module.exports = router;