const router = require("express").Router();
const { 
  createQualityMetric, 
  getQualityMetrics, 
  getQualityMetricById,
  updateQualityMetric, 
  deleteQualityMetric,
  getQualityMetricsByReport 
} = require("../controllers/qualityController");

router.post("/", createQualityMetric);
router.get("/", getQualityMetrics);
router.get("/:id", getQualityMetricById);
router.get("/report/:reportId", getQualityMetricsByReport);
router.put("/:id", updateQualityMetric);
router.delete("/:id", deleteQualityMetric);

module.exports = router;