import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', environment: process.env.NODE_ENV || 'development' });
  });

  // Simple route to serve the resume file
  app.get('/api/resume', (req, res) => {
    const resumePath = path.join(process.cwd(), 'public', 'resume.pdf');
    
    if (fs.existsSync(resumePath)) {
      res.sendFile(resumePath);
    } else {
      res.status(404).json({
        message: 'Resume file not found'
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
