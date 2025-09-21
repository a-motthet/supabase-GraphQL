// ticket.js: นิยามข้อมูลของตั๋วจอดรถ
export class Ticket {
  constructor(
    id,
    plateNumber,
    checkInTime,
    checkOutTime = null,
    slotId = null
  ) {
    if (!plateNumber || !checkInTime) {
      throw new Error("Plate number and check-in time are required.");
    }
    this.id = id;
    this.plateNumber = plateNumber;
    this.checkInTime = checkInTime;
    this.checkOutTime = checkOutTime;
    this.slotId = slotId;
  }
}
