import { BaseValidator } from "./baseValidator";

export class RequiredFieldsValidator extends BaseValidator {
  protected handle(data: any): void {
    if (!data.nome || !data.telefone || !data.origem || !data.veiculo) {
      throw new Error("Campos obrigatórios faltando");
    }
  }
}