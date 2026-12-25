const Program = require("../models/Program");

const createProgram = async (req, res) => {
  const { name, company, description, scope, outOfScope, rewards } = req.body;

  const program = await Program.create({
    name,
    company,
    description,
    scope,
    outOfScope,
    rewards,
    createdBy: req.user.id
  });

  res.status(201).json({
    success: true,
    message: "Program created",
    program
  });
};

const getPrograms = async (req, res) => {
  const programs = await Program.find()
    .populate("createdBy", "name email");

  res.json({
    success: true,
    programs
  });
};

const getProgram = async (req, res) => {
  const program = await Program.findById(req.params.id)
    .populate("createdBy", "name email");

  if (!program) {
    return res.status(404).json({
      success: false,
      message: "Program not found"
    });
  }

  res.json({
    success: true,
    program
  });
};

module.exports = {
  createProgram,
  getPrograms,
  getProgram
};