import { LeadStage, LeadStatus, LeadOrigin } from "../enums/leadEnums";

export class Lead {
  constructor(
    public id: string,
    public nome: string,
    public telefone: string,
    public origem: LeadOrigin,
    public veiculo: string,
    public stage: LeadStage,
    public status: LeadStatus
  ) {}
}