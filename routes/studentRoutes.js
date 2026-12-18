const express = require("express");
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStudentsByname,
  getStudentsByisActiveStatus,
} = require("../controllers/studentController");

const router = express.Router();

// Dedicated routes must appear before /:id

router.get("/filter/name", getStudentsByname);
router.get("/filter/active", getStudentsByisActiveStatus);

router.route("/").get(getAllStudents).post(createStudent);

router
  .route("/:id")
  .get(getStudentById)
  .patch(updateStudent)
  .delete(deleteStudent);

module.exports = router;
