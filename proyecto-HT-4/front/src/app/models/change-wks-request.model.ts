export class ChangeWksRequest {
  constructor(
    public id: number,
    public employeeName: string,
    public date: Date,
    public status: string
  ) {}
}
