import express from "express";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // MongoDB Connection
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    mongoose.connect(mongoUri)
      .then(() => console.log("✅ MongoDB Connected"))
      .catch((err) => console.error("❌ MongoDB Connection Error:", err));
  } else {
    console.warn("⚠️ MONGODB_URI not found in environment variables. Database features will be disabled.");
  }

  // Schema for Contact Messages
  const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  });

  const Contact = mongoose.model("Contact", contactSchema);

// Schema for Featured Works
  const workSchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, required: true },
    views: { type: String, required: true },
    img: { type: String, required: true },
    videoUrl: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  });

  const Work = mongoose.model("Work", workSchema);

  // Schema for Gallery Images
  const gallerySchema = new mongoose.Schema({
    title: { type: String, default: "Chas Beauty" },
    img: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  });

  const GalleryImage = mongoose.model("GalleryImage", gallerySchema);

  // Schema for Profile
  const profileSchema = new mongoose.Schema({
    photoUrl: { type: String, required: true },
    name: { type: String, default: "Anish Kumar Barnawal" },
    bio: { type: String },
    location: { type: String, default: "Chas, Bokaro Steel City" },
    socialLinks: {
      facebook: { type: String, default: '#' },
      instagram: { type: String, default: 'https://instagram.com' },
      youtube: { type: String, default: 'https://youtube.com' },
      linkedin: { type: String, default: '#' }
    },
    updatedAt: { type: Date, default: Date.now },
  });

  const Profile = mongoose.model("Profile", profileSchema);


  // Admin Authentication Middleware
  const authenticateAdmin = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ success: false, message: "Unauthorized" });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
      req.admin = decoded;
      next();
    } catch (error) {
      res.status(401).json({ success: false, message: "Invalid token" });
    }
  };

  // Middleware
  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post("/api/admin/login", async (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

    if (password === adminPassword) {
      const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET || "fallback_secret", { expiresIn: "1d" });
      return res.json({ success: true, token });
    }

    res.status(401).json({ success: false, message: "Invalid password" });
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      const newContact = new Contact({ name, email, subject, message });
      await newContact.save();
      res.status(201).json({ success: true, message: "Message sent successfully!" });
    } catch (error) {
      console.error("Error saving contact:", error);
      res.status(500).json({ success: false, message: "Failed to send message." });
    }
  });

  // API Routes for Works
  app.get("/api/works", async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        // If not connected, return empty array or seed data if we want to be resilient
        console.warn("Database not connected, returning empty works list");
        return res.json([]);
      }
      const works = await Work.find().sort({ createdAt: -1 });
      res.json(Array.isArray(works) ? works : []);
    } catch (error) {
      console.error("Error fetching works:", error);
      res.status(500).json({ success: false, message: "Failed to fetch works." });
    }
  });

  app.post("/api/works", authenticateAdmin, async (req, res) => {
    try {
      const { title, type, views, img, videoUrl } = req.body;
      const newWork = new Work({ title, type, views, img, videoUrl });
      await newWork.save();
      res.status(201).json({ success: true, message: "Work added successfully!" });
    } catch (error) {
      console.error("Error saving work:", error);
      res.status(500).json({ success: false, message: "Failed to add work." });
    }
  });

  app.delete("/api/works/:id", authenticateAdmin, async (req, res) => {
    try {
      await Work.findByIdAndDelete(req.params.id);
      res.json({ success: true, message: "Work deleted successfully!" });
    } catch (error) {
      console.error("Error deleting work:", error);
      res.status(500).json({ success: false, message: "Failed to delete work." });
    }
  });

  // Gallery API Routes
  app.get("/api/gallery", async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) return res.json([]);
      const images = await GalleryImage.find().sort({ createdAt: -1 });
      res.json(images);
    } catch (error) {
      console.error("Error fetching gallery:", error);
      res.status(500).json([]);
    }
  });

  app.post("/api/gallery", authenticateAdmin, async (req, res) => {
    try {
      const { title, img } = req.body;
      const newImage = new GalleryImage({ title, img });
      await newImage.save();
      res.status(201).json({ success: true, message: "Image added!" });
    } catch (error) {
      console.error("Error saving gallery image:", error);
      res.status(500).json({ success: false });
    }
  });

  app.delete("/api/gallery/:id", authenticateAdmin, async (req, res) => {
    try {
      await GalleryImage.findByIdAndDelete(req.params.id);
      res.json({ success: true, message: "Image deleted!" });
    } catch (error) {
      res.status(500).json({ success: false });
    }
  });

  // Profile API Routes
  app.get("/api/contacts", async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) return res.json([]);
      const contacts = await Contact.find().sort({ createdAt: -1 });
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json([]);
    }
  });

  app.delete("/api/contacts/:id", authenticateAdmin, async (req, res) => {
    try {
      await Contact.findByIdAndDelete(req.params.id);
      res.json({ success: true, message: "Contact deleted successfully!" });
    } catch (error) {
      console.error("Error deleting contact:", error);
      res.status(500).json({ success: false, message: "Failed to delete contact." });
    }
  });

  app.put("/api/works/:id", authenticateAdmin, async (req, res) => {
    try {
      const { title, type, views, img, videoUrl } = req.body;
      const work = await Work.findByIdAndUpdate(
        req.params.id,
        { title, type, views, img, videoUrl, updatedAt: new Date() },
        { new: true }
      );
      res.json({ success: true, work });
    } catch (error) {
      console.error("Error updating work:", error);
      res.status(500).json({ success: false, message: "Failed to update work." });
    }
  });

  app.get("/api/profile", async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) return res.json({});
      let profile = await Profile.findOne();
      if (!profile) {
        profile = new Profile({
          photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
          name: "Anish Kumar Barnawal",
          bio: "Born and raised in the industrial rhythm of Bokaro Steel City...",
          location: "Chas, Bokaro Steel City",
          socialLinks: {
            facebook: '#',
            instagram: 'https://instagram.com',
            youtube: 'https://youtube.com',
            linkedin: '#'
          }
        });
        await profile.save();
      }
      res.json(profile);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({});
    }
  });

  app.put("/api/profile", authenticateAdmin, async (req, res) => {
    try {
      const profileData = req.body;
      let profile = await Profile.findOne();
      if (!profile) profile = new Profile();
      
      // Update all fields
      profile.photoUrl = profileData.photoUrl || profile.photoUrl;
      profile.name = profileData.name || profile.name;
      profile.bio = profileData.bio || profile.bio;
      profile.location = profileData.location || profile.location;
      
      // Update social links if provided
      if (profileData.socialLinks) {
        profile.socialLinks = { ...profile.socialLinks, ...profileData.socialLinks };
      }
      
      profile.updatedAt = new Date();
      await profile.save();
      res.json({ success: true, message: "Profile updated!" });
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ success: false });
    }
  });


  // Seed initial data if empty
  const seedData = async () => {
    // Seed Works
    const workCount = await Work.countDocuments();
    if (workCount === 0) {
      const initialWorks = [
        { title: "Bokaro Steel Plant: A Night Symphony", type: "Reel", views: "120K", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1974&auto=format&fit=crop", videoUrl: "https://youtube.com" },
        { title: "Chas Market: The Morning Rush", type: "Vlog", views: "85K", img: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=2070&auto=format&fit=crop", videoUrl: "https://youtube.com" },
        { title: "Jharkhand Monsoon Magic", type: "Cinematic", views: "250K", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop", videoUrl: "https://youtube.com" },
        { title: "City Park: A Local's Perspective", type: "Short", views: "45K", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop", videoUrl: "https://youtube.com" },
        { title: "Street Food Tour: Chas Special", type: "Food", views: "180K", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop", videoUrl: "https://youtube.com" },
      ];
      await Work.insertMany(initialWorks);
      console.log("✅ Initial works seeded");
    }

    // Seed Gallery
    const galleryCount = await GalleryImage.countDocuments();
    if (galleryCount === 0) {
      const initialGallery = [
        { title: "Bokaro Night Lights", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1974&auto=format&fit=crop" },
        { title: "Chas Market Vibrance", img: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=2070&auto=format&fit=crop" },
        { title: "Monsoon Magic", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop" },
        { title: "City Park Serenity", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop" },
        { title: "Street Food Delights", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" },
        { title: "Golden Hour Bokaro", img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop" },
      ];
      await GalleryImage.insertMany(initialGallery);
      console.log("✅ Initial gallery seeded");
    }

    // Seed Profile (if empty)
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      const initialProfile = new Profile({
        photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
        bio: "Born and raised in the industrial rhythm of Bokaro Steel City, I capture the stories that often go unnoticed. My lens is a bridge between the middle-class reality of Chas and the cinematic beauty of our state.",
        location: "Chas, Bokaro Steel City"
      });
      await initialProfile.save();
      console.log("✅ Initial profile seeded");
    }
  };


  if (mongoUri) {
    mongoose.connection.once("open", seedData);
  }

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();
