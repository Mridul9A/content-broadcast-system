import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        
        {/* Heading */}
        <h1 className="mb-2 text-center text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="mb-6 text-center text-gray-500">
          Login to continue
        </p>

        {/* Login Form */}
        <LoginForm />

        {/* Demo Credentials */}
        <div className="mt-6 rounded-xl border bg-gray-50 p-4 text-sm">
          <h3 className="mb-3 font-semibold text-black">
            Demo Credentials
          </h3>

          <div className="space-y-2 text-gray-600">
            <p>
              <strong>Teacher:</strong>{" "}
              teacher@gmail.com
            </p>

            <p>
              <strong>Principal:</strong>{" "}
              principal@gmail.com
            </p>

            <p>
              <strong>Password:</strong>{" "}
              123456
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}