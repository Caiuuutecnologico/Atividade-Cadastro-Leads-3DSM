
import { Lead } from "../models/leadModel";

export interface LeadState {
  next(lead: Lead): void;
}