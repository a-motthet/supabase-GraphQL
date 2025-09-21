import { createClient } from "@supabase/supabase-js";
import { ParkingRepository } from "../../../ports/parking_repository.js";
import { Ticket } from "../../../domain/ticket.js";

export class SupabaseParkingAdapter extends ParkingRepository {
  constructor(supabaseUrl, supabaseKey) {
    super();
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  // แปลงข้อมูลจาก DB เป็น Domain Object
  _toDomain(dbRecord) {
    if (!dbRecord) return null;
    return new Ticket(
      dbRecord.id,
      dbRecord.plate_number,
      new Date(dbRecord.check_in_time),
      dbRecord.check_out_time ? new Date(dbRecord.check_out_time) : null
    );
  }

  async saveTicket(ticket) {
    const { data, error } = await this.supabase
      .from("tickets")
      .insert({
        plate_number: ticket.plateNumber,
        check_in_time: ticket.checkInTime,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return this._toDomain(data);
  }

  async findActiveTicketByPlate(plateNumber) {
    const { data, error } = await this.supabase
      .from("tickets")
      .select("*")
      .eq("plate_number", plateNumber)
      .is("check_out_time", null) // ค้นหาเฉพาะที่ check_out_time เป็น null
      .single();

    if (error && error.code !== "PGRST116") {
      // PGRST116 คือ 'not found'
      throw new Error(error.message);
    }
    return this._toDomain(data);
  }

  async updateTicket(ticket) {
    const { data, error } = await this.supabase
      .from("tickets")
      .update({ check_out_time: ticket.checkOutTime })
      .eq("id", ticket.id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return this._toDomain(data);
  }

  async findAllActiveTickets() {
    const { data, error } = await this.supabase
      .from("tickets")
      .select("*")
      .is("check_out_time", null); // ค้นหาทั้งหมดที่ check_out_time เป็น null

    if (error) throw new Error(error.message);

    // แปลงผลลัพธ์ที่เป็น Array ให้เป็น Array ของ Domain Object
    return data.map((ticket) => this._toDomain(ticket));
  }
}
