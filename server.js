import express from "express";
import { ApolloServer } from "apollo-server-express";
import dotenv from "dotenv";

// โหลด .env
dotenv.config();

// Import ส่วนต่างๆ ของ Hexagon
import { typeDefs } from "./src/adapters/primary/graphql/schema.js";
import { resolvers } from "./src/adapters/primary/graphql/resolvers.js";
import { SupabaseParkingAdapter } from "./src/adapters/secondary/supabase/parking_adapter.js";
import { ParkingUseCase } from "./src/application/parking_use_case.js";

// Import New service
import { SupabaseReservationAdapter } from "./src/adapters/secondary/supabase/reservation_adapter.js";
import { ReservationUseCase } from "./src/application/reservation_use_case.js";
import { createClient } from "@supabase/supabase-js";

async function startServer() {
  const app = express();

  // --- Dependency Injection ---
  // 1. สร้าง Secondary Adapter (Supabase)
  const supabaseAdapter = new SupabaseParkingAdapter(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  const supabaseClient = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );
  const supabaseReservationAdapter = new SupabaseReservationAdapter(
    supabaseClient
  );
  // 1. สร้าง Secondary Adapter สำหรับ Reservation

  // 2. สร้าง Use Case สำหรับ Reservation
  const reservationUseCase = new ReservationUseCase(supabaseReservationAdapter);

  // 2. สร้าง Use Case โดย inject adapter เข้าไป
  const parkingUseCase = new ParkingUseCase(supabaseAdapter);

  // 3. สร้าง Primary Adapter (GraphQL) และส่ง Use Case ทั้งสองเข้าไป
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers: resolvers(parkingUseCase, reservationUseCase), // ส่ง use case ใหม่เข้าไป
  });

  await apolloServer.start();
  apolloServer.applyMiddleware({ app });

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(
      `🚀 Server ready at http://localhost:${PORT}${apolloServer.graphqlPath}`
    );
  });
}

startServer();
