import { Lead } from "../models/leadModel";
import { LeadOrigin, LeadStage, LeadStatus } from "../enums/leadEnums";
import { randomUUID } from "crypto";

/**
 * Factory Pattern
 * Responsável por centralizar a criação da Lead
 */
export class LeadFactory {
  static create(data: {
    nome: string;
    telefone: string;
    origem: LeadOrigin;
    veiculo: string;
  }): Lead {
    return new Lead(
      randomUUID(),
      data.nome,
      data.telefone,
      data.origem,
      data.veiculo,
      LeadStage.CONTATO_INICIAL,
      LeadStatus.ABERTO
    );
  }
}