export class BalanceUpdatedEvent {
  public payload;
  public name;
  constructor(name, payload) {
    this.payload = payload;
    this.name = name;
  }
}
