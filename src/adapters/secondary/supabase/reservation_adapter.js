import { ReservationRepository } from "../../../ports/reservation_repository.js";
import { Reservation } from "../../../domain/reservation.js";

export class SupabaseReservationAdapter extends ReservationRepository {
  constructor(supabaseClient) {
    super();
    this.supabase = supabaseClient;
  }

  _toDomain(dbRecord) {
    if (!dbRecord) return null;
    return new Reservation(
      dbRecord.id,
      dbRecord.plate_number,
      new Date(dbRecord.reservation_time),
      dbRecord.status
    );
  }

  async save(reservation) {
    const { data, error } = await this.supabase
      .from("reservations")
      .insert({
        plate_number: reservation.plateNumber,
        reservation_time: reservation.reservationTime,
        status: reservation.status,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return this._toDomain(data);
  }

  async findActiveByPlate(plateNumber) {
    const { data, error } = await this.supabase
      .from("reservations")
      .select("*")
      .eq("plate_number", plateNumber)
      .eq("status", "ACTIVE")
      .single();
    if (error && error.code !== "PGRST116") throw new Error(error.message);
    return this._toDomain(data);
  }

  async update(reservation) {
    const { data, error } = await this.supabase
      .from("reservations")
      .update({ status: reservation.status })
      .eq("id", reservation.id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return this._toDomain(data);
  }

  async findAllActive() {
    const { data, error } = await this.supabase
      .from("reservations")
      .select("*")
      .eq("status", "ACTIVE"); // ค้นหาทั้งหมดที่ status เป็น ACTIVE

    if (error) throw new Error(error.message);
    return data.map((res) => this._toDomain(res));
  }
}
