// src/routes/lead.routes.ts
import { Router } from "express";
import { LeadFacade } from "../facade/leadFacade";
import { LeadRepository } from "../repository/leadRepository";

const router = Router();
const facade = new LeadFacade(new LeadRepository());

router.post("/", (req, res) => {
  try {
    const lead = facade.create(req.body);
    res.status(201).json(lead);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/", (_, res) => {
  res.json(facade.list());
});

router.get("/:id", (req, res) => {
  const lead = facade.get(req.params.id);
  if (!lead) return res.status(404).json({ error: "Não encontrado" });
  res.json(lead);
});

router.patch("/:id/advance", (req, res) => {
  try {
    const lead = facade.advance(req.params.id);
    res.json(lead);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

export default router;