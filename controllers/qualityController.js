const { QualityMetric, Report } = require("../models");

exports.createQualityMetric = async (req, res) => {
  try {
    const { reportId, completeness, timeliness, accuracy, legality, legibility, overallQuality } = req.body;
    
    if (!reportId) {
      return res.status(400).json({ error: "reportId is required" });
    }

    const report = await Report.findByPk(reportId);
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }

    const metric = await QualityMetric.create({
      reportId,
      completeness: completeness || false,
      timeliness: timeliness || false,
      accuracy: accuracy || false,
      legality: legality || false,
      legibility: legibility || false,
      overallQuality: overallQuality || false
    });
    
    res.status(201).json({
      message: "Quality metric created successfully",
      metric
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getQualityMetrics = async (req, res) => {
  try {
    const metrics = await QualityMetric.findAll({
      include: [{
        model: Report,
        as: 'report',
        attributes: ['id', 'facilityId', 'reportingPeriod']
      }],
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      count: metrics.length,
      metrics
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getQualityMetricById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const metric = await QualityMetric.findByPk(id, {
      include: [{
        model: Report,
        as: 'report',
        include: ['facility']
      }]
    });
    
    if (!metric) {
      return res.status(404).json({ error: "Quality metric not found" });
    }
    
    res.json({ metric });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateQualityMetric = async (req, res) => {
  try {
    const { id } = req.params;
    const { completeness, timeliness, accuracy, legality, legibility, overallQuality } = req.body;
    
    const metric = await QualityMetric.findByPk(id);
    
    if (!metric) {
      return res.status(404).json({ error: "Quality metric not found" });
    }

    await metric.update({
      completeness: completeness !== undefined ? completeness : metric.completeness,
      timeliness: timeliness !== undefined ? timeliness : metric.timeliness,
      accuracy: accuracy !== undefined ? accuracy : metric.accuracy,
      legality: legality !== undefined ? legality : metric.legality,
      legibility: legibility !== undefined ? legibility : metric.legibility,
      overallQuality: overallQuality !== undefined ? overallQuality : metric.overallQuality
    });

    res.json({
      message: "Quality metric updated successfully",
      metric
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteQualityMetric = async (req, res) => {
  try {
    const { id } = req.params;
    const metric = await QualityMetric.findByPk(id);
    
    if (!metric) {
      return res.status(404).json({ error: "Quality metric not found" });
    }

    await metric.destroy();
    res.json({ message: "Quality metric deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getQualityMetricsByReport = async (req, res) => {
  try {
    const { reportId } = req.params;
    
    const report = await Report.findByPk(reportId);
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    
    const metrics = await QualityMetric.findAll({
      where: { reportId },
      include: [{
        model: Report,
        as: 'report'
      }]
    });
    
    res.json({
      count: metrics.length,
      metrics
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};