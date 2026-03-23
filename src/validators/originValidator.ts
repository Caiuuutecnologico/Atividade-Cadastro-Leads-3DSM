import { BaseValidator } from "./baseValidator";
import { LeadOrigin } from "../enums/leadEnums";

export class OriginValidator extends BaseValidator {
  protected handle(data: any): void {
    if (!Object.values(LeadOrigin).includes(data.origem)) {
      throw new Error("Origem inválida");
    }
  }
}