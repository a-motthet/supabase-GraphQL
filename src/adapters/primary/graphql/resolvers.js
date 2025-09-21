import { GraphQLScalarType, Kind } from "graphql";

const dateTimeScalar = new GraphQLScalarType({
  name: "DateTime",
  description: "Date custom scalar type",
  serialize(value) {
    // ตอนส่ง response กลับ
    return value instanceof Date ? value.toISOString() : null;
  },
  parseValue(value) {
    // ตอนรับค่าจาก variables
    return new Date(value);
  },
  parseLiteral(ast) {
    // ตอนรับค่าจาก query string
    if (ast.kind === Kind.STRING) {
      return new Date(ast.value);
    }
    return null;
  },
});

export const resolvers = (parkingService, reserveService) => ({
  DateTime: dateTimeScalar,
  Query: {
    getActiveTicket: (_, { plateNumber }) => {
      return parkingService.getTicketByPlate(plateNumber);
    },
    getAllActiveTickets: () => {
      return parkingService.getAllActiveTickets();
    },
    getAllActiveReservations: () => {
      return reserveService.getAllActiveReservations();
    },
  },
  Mutation: {
    checkIn: async (_, { plateNumber }) => {
      try {
        const ticket = await parkingService.checkIn(plateNumber);
        return ticket;
      } catch (error) {
        // ใน production ควร log error และส่ง message ที่เป็นมิตร
        throw new Error(error.message);
      }
    },
    checkOut: async (_, { plateNumber }) => {
      try {
        const result = await parkingService.checkOut(plateNumber);
        return result;
      } catch (error) {
        throw new Error(error.message);
      }
    },
    reserveSlot: (_, { plateNumber, reservationTime }) => {
      return reserveService.reserveSlot(plateNumber, reservationTime);
    },
    cancelReservation: (_, { plateNumber }) => {
      return reserveService.cancelReservation(plateNumber);
    },
  },
});
