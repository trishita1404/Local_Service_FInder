const express = require("express");
const router = express.Router();
const AdminServiceController = require("../controller/AdminServiceController");
const upload = require("../middleware/multerCloud"); // Cloudinary multer

// LIST SERVICES
router.get("/", AdminServiceController.listServices);

// ADD SERVICE
router.get("/add", AdminServiceController.showAddForm);
router.post("/add", upload.single("image"), AdminServiceController.createService);

// EDIT SERVICE
router.get("/:id/edit", AdminServiceController.showEditForm);
router.post("/:id/edit", upload.single("image"), AdminServiceController.updateService);

// DELETE SERVICE
router.post("/:id/delete", AdminServiceController.deleteService);

// SUB-SERVICES (example)
router.get("/:serviceId/subservices", AdminServiceController.listSubServices);
router.get("/:serviceId/subservices/add", AdminServiceController.showAddSubServiceForm);
router.post("/:serviceId/subservices/add", AdminServiceController.createSubService);
router.post("/:serviceId/subservices/delete/:subServiceId", AdminServiceController.deleteSubService);

module.exports = router;
