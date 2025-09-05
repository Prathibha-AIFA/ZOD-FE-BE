import express from "express";
import cors from "cors";
import { z } from "zod";

const app = express();
app.use(cors()); 
app.use(express.json()); // parse JSON body

// Zod schema same as front end
const userSchema = z
  .object({
    firstName: z.string().min(4).max(30),
    lastName: z.string().min(4).max(30),
    age: z.number().min(10).max(30),
    email: z.string().email(),
    password: z.string().min(7).max(20),
    confirmPassword: z.string().min(7).max(20),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// route
app.post("/register", (req, res) => {
  const result = userSchema.safeParse(req.body); // checks data with the schema

  if (!result.success) {
    return res.status(400).json({ errors: result.error.format() });
  }

  res.status(201).json({ message: "User registered successfully here" });
});

// Start backend
app.listen(5000, () => console.log(" Backend running on server"));
