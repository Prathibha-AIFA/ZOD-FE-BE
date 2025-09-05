import { z } from "zod";
import "./App.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

// imported zod for validation.
// imported react-hook-form and zodResolver to connect form handling with validation

const schema = z
  .object({
    firstName: z.string().min(4).max(30),
    lastName: z.string().min(4).max(30),
    age: z.number().min(10).max(30),
    email: z.string().email(),
    password: z.string().min(7).max(20),
    confirmPassword: z.string().min(7).max(20),
  })
  // here defining rules for each field (first name, last name, email, etc.)
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

  //adding a custom rule like password must match confirm password.

type FormData = z.infer<typeof schema>;
//automatically creates a TypeScript type (FormData) that precisely matches the shape and types of the data 
// that your Zod schema is designed to validate.

function App() {
  const {
    register,
    handleSubmit //You pass your actual onSubmit function to handleSubmit (onSubmit={handleSubmit(yourSubmitFunction)})
    ,formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  //This configures the form to use an external validation library, in this case, Zod.

const submitData = async (data: FormData) => {
  try {
    const response = await axios.post("http://localhost:5000/register", data);

    console.log("Success", response.data.message);
  } catch (error: any) {
    if (error.response) {
      console.error("Validation failed:", error.response.data.errors);
    } else {     

      console.error("Error connecting twith backend:", error.message);
    }
  }
}

  return (
    <form onSubmit={handleSubmit(submitData)}>
      <label>First Name:</label>
      <input type="text" {...register("firstName")} />
      <p>{errors.firstName?.message}</p>

      <label>Last Name:</label>
      <input type="text" {...register("lastName")} />
      <p>{errors.lastName?.message}</p>

      <label>Email:</label>
      <input type="email" {...register("email")} />
      <p>{errors.email?.message}</p>

      <label>Age:</label>
      <input type="number" {...register("age", { valueAsNumber: true })} />
      <p>{errors.age?.message}</p>

      <label>Password:</label>
      <input type="password" {...register("password")} />
      <p>{errors.password?.message}</p>

      <label>Confirm Password:</label>
      <input type="password" {...register("confirmPassword")} />
      <p>{errors.confirmPassword?.message}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default App;
