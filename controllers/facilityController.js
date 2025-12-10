const { Facility, Report, QualityMetric } = require("../models");

exports.createFacility = async (req, res) => {
  try {
    const { name, region, zone, woreda, hub } = req.body;
    
    if (!name || !region) {
      return res.status(400).json({ error: "Name and region are required" });
    }

    const facility = await Facility.create({
      name,
      region,
      zone,
      woreda,
      hub
    });
    
    res.status(201).json({
      message: "Facility created successfully",
      facility
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getFacilities = async (req, res) => {
  try {
    const facilities = await Facility.findAll({
      include: [{
        model: Report,
        as: 'reports',
        include: [{
          model: QualityMetric,
          as: 'qualityMetrics'
        }]
      }],
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      count: facilities.length,
      facilities
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getFacilityById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const facility = await Facility.findByPk(id, {
      include: [{
        model: Report,
        as: 'reports',
        include: [{
          model: QualityMetric,
          as: 'qualityMetrics'
        }]
      }]
    });
    
    if (!facility) {
      return res.status(404).json({ error: "Facility not found" });
    }
    
    res.json({ facility });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateFacility = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, region, zone, woreda, hub } = req.body;
    
    const facility = await Facility.findByPk(id);
    
    if (!facility) {
      return res.status(404).json({ error: "Facility not found" });
    }

    await facility.update({
      name: name || facility.name,
      region: region || facility.region,
      zone: zone || facility.zone,
      woreda: woreda || facility.woreda,
      hub: hub || facility.hub
    });

    res.json({
      message: "Facility updated successfully",
      facility
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteFacility = async (req, res) => {
  try {
    const { id } = req.params;
    const facility = await Facility.findByPk(id);
    
    if (!facility) {
      return res.status(404).json({ error: "Facility not found" });
    }

    await facility.destroy();
    res.json({ message: "Facility deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};