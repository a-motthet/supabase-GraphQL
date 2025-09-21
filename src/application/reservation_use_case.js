import { ReserveService } from "../ports/reserve_service.js";
import { Reservation } from "../domain/reservation.js";

export class ReservationUseCase extends ReserveService {
  constructor(reservationRepository) {
    super();
    this.reservationRepository = reservationRepository;
  }

  async reserveSlot(plateNumber, reservationTime) {
    const existingReservation =
      await this.reservationRepository.findActiveByPlate(plateNumber);
    if (existingReservation) {
      throw new Error(
        `Plate ${plateNumber} already has an active reservation.`
      );
    }

    const newReservation = new Reservation(
      null,
      plateNumber,
      new Date(reservationTime)
    );
    return this.reservationRepository.save(newReservation);
  }

  async cancelReservation(plateNumber) {
    const reservation = await this.reservationRepository.findActiveByPlate(
      plateNumber
    );
    if (!reservation) {
      throw new Error(`No active reservation found for plate ${plateNumber}.`);
    }

    reservation.status = "CANCELLED";
    return this.reservationRepository.update(reservation);
  }

  async getAllActiveReservations() {
    return this.reservationRepository.findAllActive();
  }
}
