const { Report, QualityMetric, Facility } = require("../models");

exports.createReport = async (req, res) => {
  try {
    const { facilityId, reportingPeriod } = req.body;
    
    if (!facilityId || !reportingPeriod) {
      return res.status(400).json({ error: "facilityId and reportingPeriod are required" });
    }

    const facility = await Facility.findByPk(facilityId);
    if (!facility) {
      return res.status(404).json({ error: "Facility not found" });
    }

    const report = await Report.create({
      facilityId,
      reportingPeriod: new Date(reportingPeriod),
      submittedAt: new Date()
    });
    
    res.status(201).json({
      message: "Report created successfully",
      report
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.findAll({
      include: [
        { 
          model: Facility, 
          as: 'facility',
          attributes: ['id', 'name', 'region', 'zone', 'woreda', 'hub']
        },
        {
          model: QualityMetric,
          as: 'qualityMetrics'
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      count: reports.length,
      reports
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getReportById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const report = await Report.findByPk(id, {
      include: [
        { 
          model: Facility, 
          as: 'facility',
          attributes: ['id', 'name', 'region', 'zone', 'woreda', 'hub']
        },
        {
          model: QualityMetric,
          as: 'qualityMetrics'
        }
      ]
    });
    
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    
    res.json({ report });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { facilityId, reportingPeriod } = req.body;
    
    const report = await Report.findByPk(id);
    
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }

    if (facilityId) {
      const facility = await Facility.findByPk(facilityId);
      if (!facility) {
        return res.status(404).json({ error: "Facility not found" });
      }
    }

    await report.update({
      facilityId: facilityId || report.facilityId,
      reportingPeriod: reportingPeriod ? new Date(reportingPeriod) : report.reportingPeriod
    });

    res.json({
      message: "Report updated successfully",
      report
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteReport = async (req, res) => {
  try {
    const { id } = req.params;
    const report = await Report.findByPk(id);
    
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }

    await report.destroy();
    res.json({ message: "Report deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getReportsByFacility = async (req, res) => {
  try {
    const { facilityId } = req.params;
    
    const facility = await Facility.findByPk(facilityId);
    if (!facility) {
      return res.status(404).json({ error: "Facility not found" });
    }
    
    const reports = await Report.findAll({
      where: { facilityId },
      include: [
        { 
          model: Facility, 
          as: 'facility',
          attributes: ['id', 'name', 'region', 'zone', 'woreda', 'hub']
        },
        {
          model: QualityMetric,
          as: 'qualityMetrics'
        }
      ],
      order: [['reportingPeriod', 'DESC']]
    });
    
    res.json({
      count: reports.length,
      reports
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};