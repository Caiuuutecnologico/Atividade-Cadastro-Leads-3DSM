import { LeadState } from "../leadState";
import { Lead } from "../../models/leadModel";
import { LeadStage } from "../../enums/leadEnums";

export class EnviouPropostaState implements LeadState {
  next(lead: Lead) {
    lead.stage = LeadStage.AGUARDANDO_RESPOSTA;
  }
}