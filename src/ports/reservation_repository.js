export class ReservationRepository {
  save(reservation) {
    throw new Error("Method 'save' must be implemented.");
  }

  findActiveByPlate(plateNumber) {
    throw new Error("Method 'findActiveByPlate' must be implemented.");
  }

  update(reservation) {
    throw new Error("Method 'update' must be implemented.");
  }

  findAllActive() {
    throw new Error("Method 'findAllActive' must be implemented.");
  }
}
