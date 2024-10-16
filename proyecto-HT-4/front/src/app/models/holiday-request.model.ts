export class HolidayRequest {
  constructor(
    public id: number,
    public employeeName: string,
    public startDate: Date,
    public endDate: Date,
    public status: string
  ) {}
}
