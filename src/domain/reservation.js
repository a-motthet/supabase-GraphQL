export class Reservation {
  constructor(id, plateNumber, reservationTime, status = "ACTIVE") {
    if (!plateNumber || !reservationTime) {
      throw new Error("Plate number and reservation time are required.");
    }
    this.id = id;
    this.plateNumber = plateNumber;
    this.reservationTime = reservationTime;
    this.status = status; // ACTIVE, CANCELLED, COMPLETED
  }
}
