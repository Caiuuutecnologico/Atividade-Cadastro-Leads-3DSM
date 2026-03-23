// src/facade/LeadFacade.ts
import { LeadFactory } from "../factory/leadFactory";
import { LeadRepository } from "../repository/leadRepository";
import { RequiredFieldsValidator } from "../validators/requiredFieldsValidator";
import { OriginValidator } from "../validators/originValidator";
import { ContatoInicialState } from "../state/states/contatoInicialState";
import { EnviouPropostaState } from "../state/states/enviouPropostaState";
import { AguardandoRespostaState } from "../state/states/aguardandoRespostaState";

/*
 * Facade Pattern
*/
export class LeadFacade {
  constructor(private repo: LeadRepository) {}

  create(data: any) {
    // Chain of Responsibility
    const validator = new RequiredFieldsValidator();
    validator.setNext(new OriginValidator());
    validator.validate(data);

    const lead = LeadFactory.create(data);
    return this.repo.save(lead);
  }

  list() {
    return this.repo.findAll();
  }

  get(id: string) {
    return this.repo.findById(id);
  }

  advance(id: string) {
    const lead = this.repo.findById(id);
    if (!lead) throw new Error("Lead não encontrada");

    if (lead.status.includes("Finalizado")) {
      throw new Error("Lead já finalizada");
    }

    let state;

    switch (lead.stage) {
      case "Contato inicial":
        state = new ContatoInicialState();
        break;
      case "Enviou proposta":
        state = new EnviouPropostaState();
        break;
      case "Aguardando resposta do cliente":
        state = new AguardandoRespostaState();
        break;
      default:
        throw new Error("Fluxo finalizado");
    }

    state.next(lead);
    return lead;
  }
}