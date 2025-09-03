export class CbcProcessingError extends Error {
  public readonly payload;
  constructor(data: any) {
    super(data);
    this.payload = data;
  }
}
