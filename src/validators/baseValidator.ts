export abstract class BaseValidator {
  protected next?: BaseValidator;

  setNext(next: BaseValidator) {
    this.next = next;
    return next;
  }

  validate(data: any) {
    this.handle(data);
    if (this.next) this.next.validate(data);
  }

  protected abstract handle(data: any): void;
}