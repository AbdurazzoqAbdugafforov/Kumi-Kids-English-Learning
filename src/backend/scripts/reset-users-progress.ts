import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: connectDB } = await import("@/backend/db/mongoose");
  const { default: User } = await import("@/backend/models/User");

  await connectDB();

  const result = await User.updateMany(
    {},
    {
      $set: {
        coins: 0,
        xp: 0,
        level: 1,
        streak: 0,
        completed_tests: [],
        seasonalClaims: [],
        lastActiveDate: null,
      },
    },
  );

  console.log(
    JSON.stringify({
      matched: result.matchedCount,
      modified: result.modifiedCount,
    }),
  );

  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error("[reset-users-progress]", error);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});
