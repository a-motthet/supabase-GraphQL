import { gql } from "apollo-server-express";

export const typeDefs = gql`
  scalar DateTime

  type Ticket {
    id: ID!
    plateNumber: String!
    checkInTime: DateTime!
    checkOutTime: DateTime
  }

  type Reservation {
    id: ID!
    plateNumber: String!
    reservationTime: DateTime!
    status: String!
  }

  type CheckOutResult {
    ticket: Ticket!
    fee: Float!
  }

  type Query {
    getActiveTicket(plateNumber: String!): Ticket
    getAllActiveTickets: [Ticket!]!
    getAllActiveReservations: [Reservation!]!
  }

  type Mutation {
    checkIn(plateNumber: String!): Ticket
    checkOut(plateNumber: String!): CheckOutResult
    reserveSlot(plateNumber: String!, reservationTime: DateTime!): Reservation
    cancelReservation(plateNumber: String!): Reservation
  }
`;
