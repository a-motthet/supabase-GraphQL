// parking_repository.js: กำหนดว่าเราต้องการ "คุยกับฐานข้อมูล" ด้วยฟังก์ชันอะไร
export class ParkingRepository {
  saveTicket(ticket) {
    throw new Error("Method 'saveTicket' must be implemented.");
  }

  findActiveTicketByPlate(plateNumber) {
    throw new Error("Method 'findActiveTicketByPlate' must be implemented.");
  }

  updateTicket(ticket) {
    throw new Error("Method 'updateTicket' must be implemented.");
  }

  findAllActiveTickets() {
    throw new Error("Method 'findAllActiveTickets' must be implemented.");
  }
}
