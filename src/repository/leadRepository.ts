
import { Lead } from "../models/leadModel";

export class LeadRepository {
  private leads: Lead[] = [];

  save(lead: Lead) {
    this.leads.push(lead);
    return lead;
  }

  findAll() {
    return this.leads;
  }

  findById(id: string) {
    return this.leads.find(l => l.id === id);
  }
}