export class HolidayRequest {
  constructor(
    public id: number,
    public start_time: Date,
    public end_time: Date,
    public status: string
  ) {}
}
