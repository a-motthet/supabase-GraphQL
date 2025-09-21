// parking_use_case.js: Implement การทำงานของ ParkingService
import { ParkingService } from "../ports/parking_service.js";
import { Ticket } from "../domain/ticket.js";

export class ParkingUseCase extends ParkingService {
  // เราจะ inject repository (dependency injection) เข้ามา
  constructor(parkingRepository) {
    super();
    this.parkingRepository = parkingRepository;
  }

  async checkIn(plateNumber) {
    // 1. ตรวจสอบว่ามีรถทะเบียนนี้จอดอยู่แล้วหรือไม่
    const existingTicket = await this.parkingRepository.findActiveTicketByPlate(
      plateNumber
    );
    if (existingTicket) {
      throw new Error(
        `Vehicle with plate ${plateNumber} is already checked in.`
      );
    }

    // 2. สร้างตั๋วใหม่
    const newTicket = new Ticket(null, plateNumber, new Date());

    // 3. บันทึกตั๋วผ่าน repository port
    const savedTicket = await this.parkingRepository.saveTicket(newTicket);
    return savedTicket;
  }

  async checkOut(plateNumber) {
    // 1. ค้นหาตั๋วที่ยังจอดอยู่
    const ticket = await this.parkingRepository.findActiveTicketByPlate(
      plateNumber
    );
    if (!ticket) {
      throw new Error(`No active ticket found for plate ${plateNumber}.`);
    }

    // 2. อัปเดตเวลา check-out
    ticket.checkOutTime = new Date();

    // 3. คำนวณค่าจอด (ตัวอย่าง: ชั่วโมงละ 10 บาท)
    const durationHours =
      (ticket.checkOutTime - ticket.checkInTime) / (1000 * 60 * 60);
    const fee = Math.ceil(durationHours) * 10;

    // 4. บันทึกการเปลี่ยนแปลง
    await this.parkingRepository.updateTicket(ticket);

    return { ticket, fee };
  }

  async getTicketByPlate(plateNumber) {
    return this.parkingRepository.findActiveTicketByPlate(plateNumber);
  }

  async getAllActiveTickets() {
    return this.parkingRepository.findAllActiveTickets();
  }
}
