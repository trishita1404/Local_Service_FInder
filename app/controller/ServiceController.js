const Service = require("../model/Service");
const cloudinary = require("../config/cloudinary"); 

class ServiceController {

  // CREATE SERVICE (Admin)
  static async createService(req, res) {
    try {
      const { name, description } = req.body;

      // ⬇ Upload image to Cloudinary if file exists
      let image = null;
      if (req.file) {
  const imageResult = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "services" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(req.file.buffer);
  });
  image = imageResult.secure_url;
  console.log("Cloudinary Image URL:", image);
}Service

      let subServices = [];
      if (req.body.subServices) {
        subServices = JSON.parse(req.body.subServices);
      }

      const newService = new Service({
        name,
        description,
        image,
        subServices,
      });

      await newService.save();

      return res.status(201).json({
        success: true,
        message: "Service created successfully",
        data: newService,
      });

    } catch (error) {
      console.error("SERVICE CREATE ERROR:", error);
      return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  }

  // FRONTEND — SHOW ALL SERVICES
  static async getAllServices(req, res) {
    try {
      const services = await Service.find().sort({ createdAt: -1 });

 // Ensure image field is always a string
      const servicesWithImage = services.map(s => ({
        ...s.toObject(),
        image: s.image || "/default-service.png"
      }));

      res.render("services", { services });
    } catch (error) {
      console.error("SERVICES PAGE ERROR:", error);
      res.status(500).send("Internal Server Error");
    }
  }

  // FRONTEND — SHOW SERVICE DETAILS PAGE
  static async getServiceById(req, res) {
    try {
      const service = await Service.findById(req.params.id);

      if (!service) {
        return res.render("serviceDetails/notFound");
      }

      // ⬇ ALWAYS load single dynamic universal details page
      return res.render("serviceDetails/serviceDetails", {
        service
      });

    } catch (error) {
      console.error("GET SERVICE ERROR:", error);
      return res.render("serviceDetails/notFound");
    }
  }

  // UPDATE SERVICE (Admin)
  static async updateService(req, res) {
  try {
    const { name, description } = req.body;

    let subServices = [];
    if (req.body.subServices) {
      subServices = JSON.parse(req.body.subServices);
    }

    let image;
    if (req.file) {
      // Upload new image to Cloudinary
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "services" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        stream.end(req.file.buffer); // multer memory storage buffer
      });
      image = result.secure_url;
    }

    const updateData = {
      name,
      description,
      subServices,
    };

    if (image) updateData.image = image;

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedService) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: updatedService,
    });

  } catch (error) {
    console.error("UPDATE SERVICE ERROR:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}
  // DELETE SERVICE (Admin)
  static async deleteService(req, res) {
    try {
      const deletedService = await Service.findByIdAndDelete(req.params.id);

      if (!deletedService) {
        return res.status(404).json({
          success: false,
          message: "Service not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Service deleted successfully",
      });

    } catch (error) {
      console.error("DELETE SERVICE ERROR:", error);
      return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  }
}

module.exports = ServiceController;
