import Application from "../models/Application.js";

export const createApplication = async (req, res) => {
  const application = await Application.create({
    studentId: req.user._id,
    courseId: req.body.courseId,
    documents: req.files?.map((f) => f.path) || [],
    status: "applied"
  });
  res.status(201).json(application);
};

export const getMyApplications = async (req, res) => {
  const applications = await Application.find({ studentId: req.user._id }).populate("courseId", "name fees");
  res.json(applications);
};

export const getAllApplications = async (_, res) => {
  const applications = await Application.find()
    .populate("studentId", "name email")
    .populate("courseId", "name fees")
    .sort({ createdAt: -1 });
  res.json(applications);
};

export const updateApplicationStatus = async (req, res) => {
  const app = await Application.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  if (!app) return res.status(404).json({ message: "Application not found" });
  res.json(app);
};
