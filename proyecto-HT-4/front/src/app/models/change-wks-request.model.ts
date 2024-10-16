export class ChangeWKSRequest {
  constructor(
    public id: number,
    public date: Date,
    public status: string
  ) {}
}
