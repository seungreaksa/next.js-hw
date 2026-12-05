import { useForm, type SubmitHandler } from "react-hook-form";
// useForm (register, handleSubmit, formstate)

type RegisterFormValues = {
  username: string;
  phoneNumber: string;
  address: {
    addressLine1: string;
    addressLine2: string;
    road: string;
    LinkAddress: string;
  };
  email: string;
  password: string;
  confirmPassword: string;
  profile: string;
};

export default function RegisterForm() {
    // useForm (register, handleSubmit, formstate)
  const {
    register, // ចាំចាប់យករាល់ការបញ្ចូលទិន្នន័យកពីអ្នកប្រើប្រាស់
    handleSubmit, // សរសេរ​logic ដើម្បីដំណើរទាញយកព័ត៌មានពីអ្នកប្រើប្រាស់
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      username: "istad",
      phoneNumber: "",
      address: {
        addressLine1: "",
        addressLine2: "",
        road: "",
        LinkAddress: "",
      },
      email: "",
      password: "Dlx0z?FawqwP*o6",
      confirmPassword: "qFTqHjr2pcz4a",
      profile:
        "https://i.pinimg.com/736x/85/2b/32/852b32d6b8a37d018b82dbcea8cce7f6.jpg",
    },
  });

  // logic handle register
  const onHandleRegisterForm: SubmitHandler<RegisterFormValues> = (data) => {
    console.log(`=====> Output from input form:`, data);
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
       {" "}
      <div className="mb-6 space-y-1.5">
           {" "}
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Create an account
        </h3>
           {" "}
        <p className="text-sm text-zinc-500">
          Enter your details below to register your account
        </p>
         {" "}
      </div>
       {" "}
      <form onSubmit={handleSubmit(onHandleRegisterForm)} className="space-y-4">
            {/* Username */}   {" "}
        <div className="space-y-2">
               {" "}
          <label
            htmlFor="username"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
                    Username      {" "}
          </label>
               {" "}
          <input
            id="username"
            type="text"
            placeholder="sinat"
            {...register("username", { required: "Username is required" })}
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
          />
             {" "}
        </div>
            {/* Phone Number */}   {" "}
        <div className="space-y-2">
               {" "}
          <label
            htmlFor="phoneNumber"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
                    Phone Number      {" "}
          </label>
               {" "}
          <input
            id="phoneNumber"
            type="tel"
            placeholder="+1 (555) 000-0000"
            {...register("phoneNumber", {
              required: "Phone number is required",
            })}
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
          />
             {" "}
        </div>
            {/* Email */}   {" "}
        <div className="space-y-2">
               {" "}
          <label
            htmlFor="email"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
                    Email      {" "}
          </label>
               {" "}
          <input
            id="email"
            type="email"
            placeholder="m@example.com"
            {...register("email", { required: "Email is required" })}
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
          />
             {" "}
        </div>
            {/* Password */}   {" "}
        <div className="space-y-2">
               {" "}
          <label
            htmlFor="password"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
                    Password      {" "}
          </label>
               {" "}
          <input
            id="password"
            type="password"
            {...register("password", { required: "Password is required" })}
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
          />
             {" "}
        </div>
            {/* Confirm Password */}   {" "}
        <div className="space-y-2">
               {" "}
          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
                    Confirm Password      {" "}
          </label>
               {" "}
          <input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword", {
              required: "Please confirm your password",
            })}
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
          />
             {" "}
        </div>
            {/* Submit Button */}   {" "}
        <button
          type="submit"
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50"
        >
                Register    {" "}
        </button>
         {" "}
      </form>
    </div>
  );
}
