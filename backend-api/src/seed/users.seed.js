import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDatabase } from "../config/db.js";
import { User } from "../models/User.js";
import { Role } from "../models/Role.js";

async function seedUsers() {
  await connectDatabase();
  await User.deleteMany({});

  const adminRole = await Role.findOne({ name: "ADMIN" });
  const customerRole = await Role.findOne({ name: "CUSTOMER" });

  if (!adminRole || !customerRole) {
    console.error("Roles not found. Run roles.seed.js first.");
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash("Password123!", 10);

  await User.insertMany([
    {
      username: "admin1",
      passwordHash,
      roles: [adminRole._id],
      accountStatus: "ACTIVE",
      profile: {
        firstName: "Victoria",
        lastName: "Clark",
        email: "admin1@example.com",
        userType: "INTERNAL",
        department: "Administration",
        jobTitle: "Platform Administrator"
      }
    },
    {
      username: "customer1",
      passwordHash,
      roles: [customerRole._id],
      accountStatus: "ACTIVE",
      profile: {
        firstName: "Emma",
        lastName: "Watson",
        email: "customer1@example.com",
        userType: "CUSTOMER",
        city: "Toronto",
        country: "Canada"
      }
    }
  ]);

  console.log("Users seeded.");
  await mongoose.disconnect();
}

seedUsers().catch((error) => {
  console.error(error);
  process.exit(1);
});