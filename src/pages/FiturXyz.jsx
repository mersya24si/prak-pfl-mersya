import { Button } from "@/components/ui/button";
import PageHeader from "../components/PageHeader";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function FiturXyz() {
  return (
    <div id="dashboard-container" className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <PageHeader title="Fitur XYZ" />

          <div className="flex items-center gap-2 mt-2 text-gray-500">
            <span>Dashboard</span>
            <span>/</span>
            <span>Order List</span>
          </div>
        </div>

        <Button>Add Button</Button>
      </div>

      {/* Isi Halaman */}
      <div>
        <p className="text-gray-700 mb-4">Ini Halaman Fitur XYZ</p>

        <div className="flex gap-2 flex-wrap mb-6">
          <Button variant="outline" size="sm">
            TEST
          </Button>

          <Button variant="default">Default</Button>

          <Button variant="ghost">Ghost</Button>

          <Button variant="destructive">Destructive</Button>

          <Button variant="link">Link</Button>
        </div>
      </div>

      {/* Card Login */}
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>

          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>

          <CardAction>
            <Button variant="link">Sign Up</Button>
          </CardAction>
        </CardHeader>

        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="w-full rounded-md border p-2"
                />
              </div>

              <div className="grid gap-2">
                <div className="flex items-center">
                  <label htmlFor="password" className="text-sm font-medium">
                    Password
                  </label>

                  <a
                    href="#"
                    className="ml-auto text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>

                <input
                  id="password"
                  type="password"
                  required
                  className="w-full rounded-md border p-2"
                />
              </div>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <Button className="w-full">Login</Button>

          <Button variant="outline" className="w-full">
            Login with Google
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
