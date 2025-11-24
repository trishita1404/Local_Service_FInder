const Service = require("../model/Service");
const cloudinary = require("../config/cloudinary");
const { v4: uuidv4 } = require('uuid');

class AdminServiceController {

  /* ================================
     MAIN SERVICE CRUD
  ================================ */

  // LIST SERVICES
  static async listServices(req, res) {
    try {
      const services = await Service.find().sort({ createdAt: -1 });
      res.render("admin/services", {
        services,
        active: "services" 
      });
    } catch (err) {
      console.error(err);
      res.status(500).send("Error loading services");
    }
  }

  // SHOW ADD FORM
  static async showAddForm(req, res) {
    res.render("admin/addService",{ active: "services" });
  }

  // CREATE SERVICE
  static async createService(req, res) {
    try {
      const { name, description } = req.body;

      const subServices = req.body.subServiceDescriptions
        ? req.body.subServiceDescriptions.map((description, i) => ({
            description,
            price: Number(req.body.subServicePrices[i]) || 0
          }))
        : [];

      // Upload image to Cloudinary if exists
      let image = null;
      if (req.file) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "services" },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );
          stream.end(req.file.buffer); 
        });
        console.log("Cloudinary Image URL:", result.secure_url); 
      image = result.secure_url;
      }

      await Service.create({
        serviceId: uuidv4(),
        name,
        description,
        image,
        subServices
      });

      res.redirect("/admin/services");
    } catch (err) {
      console.log("Error creating service:", err);
      res.status(500).send("Failed to create service");
    }
  }

  // SHOW EDIT FORM
  static async showEditForm(req, res) {
    try {
      const service = await Service.findById(req.params.id);
      res.render("admin/editService", { service , active: "services" });
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to load edit page");
    }
  }

  // UPDATE SERVICE
  static async updateService(req, res) {
    try {
      const { name, description } = req.body;

      const service = await Service.findById(req.params.id);
      if (!service) return res.status(404).send("Service not found");

      service.name = name;
      service.description = description;

      // Upload new image to Cloudinary if provided
      if (req.file) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "services" },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );
          stream.end(req.file.buffer);
        });
        service.image = result.secure_url;
      }

      if (req.body.subServiceIds && req.body.subServiceDescriptions) {
        req.body.subServiceIds.forEach((subId, i) => {
          const sub = service.subServices.id(subId);
          if (sub) {
            sub.description = req.body.subServiceDescriptions[i] || '';
            sub.price = Number(req.body.subServicePrices[i]) || 0;
          }
        });
      }

      await service.save();
      res.redirect("/admin/services");
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to update service");
    }
  }

  // DELETE SERVICE
  static async deleteService(req, res) {
    try {
      await Service.findByIdAndDelete(req.params.id);
      res.redirect("/admin/services");
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to delete");
    }
  }

  /* ================================
     SUB-SERVICES CRUD
  ================================ */

  // LIST SUB-SERVICES
  static async listSubServices(req, res) {
    try {
      const service = await Service.findById(req.params.serviceId);
      if (!service) return res.status(404).send("Service not found");

      res.render("admin/subservices/list", { service , active: "services" });
    } catch (err) {
      console.log("LIST SUB SERVICE ERROR:", err);
      res.status(500).send("Internal server error");
    }
  }

  // SHOW ADD SUB-SERVICE FORM
  static async showAddSubServiceForm(req, res) {
    try {
      const service = await Service.findById(req.params.serviceId);
      if (!service) return res.status(404).send("Service not found");

      res.render("admin/subservices/add", { service , active: "services" });
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to load add sub-service form");
    }
  }

  // CREATE SUB-SERVICE
  static async createSubService(req, res) {
    try {
      const { description, price } = req.body;

      await Service.findByIdAndUpdate(
        req.params.serviceId,
        { $push: { subServices: { description, price } } }
      );

      res.redirect(`/admin/services/${req.params.serviceId}/subservices`);
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to add sub-service");
    }
  }

  // SHOW EDIT SUB-SERVICE FORM
  static async showEditSubServiceForm(req, res) {
    try {
      const service = await Service.findById(req.params.serviceId);
      if (!service) return res.status(404).send("Service not found");

      const subService = service.subServices.id(req.params.subServiceId);
      if (!subService) return res.status(404).send("Sub-service not found");

      res.render("admin/subservices/edit", { service, subService });
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to load edit sub-service page");
    }
  }

  // UPDATE SUB-SERVICE
  static async updateSubService(req, res) {
    try {
      const { description, price } = req.body;

      await Service.updateOne(
        { _id: req.params.serviceId, "subServices._id": req.params.subServiceId },
        {
          $set: {
            "subServices.$.description": description,
            "subServices.$.price": price
          }
        }
      );

      res.redirect(`/admin/services/${req.params.serviceId}/subservices`);
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to update sub-service");
    }
  }

  // DELETE SUB-SERVICE
  static async deleteSubService(req, res) {
    try {
      await Service.findByIdAndUpdate(req.params.serviceId, {
        $pull: { subServices: { _id: req.params.subServiceId } }
      });

      res.redirect(`/admin/services/${req.params.serviceId}/subservices`);
    } catch (err) {
      console.log(err);
      res.status(500).send("Failed to delete sub-service");
    }
  }
}

module.exports = AdminServiceController;
