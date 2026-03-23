import { LeadState } from "../leadState";
import { Lead } from "../../models/leadModel";
import { LeadStage, LeadStatus } from "../../enums/leadEnums";

export class ContatoInicialState implements LeadState {
  next(lead: Lead) {
    lead.stage = LeadStage.ENVIOU_PROPOSTA;
    lead.status = LeadStatus.EM_NEGOCIACAO;
  }
}