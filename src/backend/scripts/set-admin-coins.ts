import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: connectDB } = await import("@/backend/db/mongoose");
  const { default: User } = await import("@/backend/models/User");

  await connectDB();

  const result = await User.updateMany(
    { role: "admin", coins: { $lt: 1000 } },
    { $set: { coins: 1000 } },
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
  console.error("[set-admin-coins]", error);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});
