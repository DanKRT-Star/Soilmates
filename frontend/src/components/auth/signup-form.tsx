import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "../ui/label"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAuthStore } from "@/stores/useAuthStore"
import { useNavigate } from "react-router"

const signupSchema = z.object({
  fullname: z.string().min(2, "Full name must be at least 2 characters"),
  username: z.string().min(2, "Username must be at least 2 characters"),
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

type SignUpFormValues = z.infer<typeof signupSchema>

export function SignupForm({className, ...props}: React.ComponentProps<"div">) {
  const {signUp} = useAuthStore();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignUpFormValues) => {
    const { fullname, username, email, password } = data;
    await signUp(username, email, password, fullname);
    navigate('/signin');
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-6">
              {/* Header Section */}
              <div className="flex flex-col items-center text-center gap-2">
                <a href="/"
                  className="mx-auto block w-fit text-center"
                >
                  <img className="w-10" src="/logo.png" alt="Logo"/>
                </a>

                <h1 className="text-2xl font-bold">Create new account</h1>
                <p className="text-muted-foreground text-balance">
                  Welcome to soilmate! Create your account to start 
                </p>
              </div>

              {/* Full name */}
              <div className="space-y-2">
                <Label htmlFor="lastname">Full name</Label>
                <Input
                  id="fullname"
                  type="text"
                  placeholder="John Doe"
                  {...register("fullname")}
                />

                {errors.fullname && (
                  <p className="text-sm text-destructive">{errors.fullname.message}</p>
                )}
              </div>

              {/* User name */}
              <div className="space-y-2">
                <Label htmlFor="username">Display name</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="John"
                  {...register("username")}
                />
                {errors.username && (
                  <p className="text-sm text-destructive">{errors.username.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="abc123@gmail.com"
                  {...register("email")}
                  />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button type="submit" className="mt-4 w-full" disabled={isSubmitting}>
                Continue
              </Button>

              <div className="text-center text-sm">
                Already have an account? <a href="/signin" className="underline underline-offset-4 hover:text-primary">Log in</a>
              </div>
              
            </div>
          </form>
          <div className="relative hidden md:block">
            <img
              src="/placeholder.png"
              alt="Image"
              className="absolute h-11/12 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 object-cover "
            />
          </div>
        </CardContent>
      </Card>
      <div className="px-6 text-center *:[a]:underline *:[a]:underline-offset-4 *:[a]:hover:text-primary text-sm">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  )
}
