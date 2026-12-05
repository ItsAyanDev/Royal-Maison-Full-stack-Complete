"use client"

import { LoginPayload, LoginResponse } from "@/app/types/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

async function LoginAdmin(Payload: LoginPayload): Promise<LoginResponse> {
  const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800"
  const response = await fetch(`${apiURL}/api/admin/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    credentials: "include",
    body: JSON.stringify(Payload)
  })

  const data: LoginResponse = await response.json()

  if (!response.ok) {
    throw new Error(data.message || "Invalid credentials.")
  }

  return data
}

export default function LoginForm() {
  const router = useRouter();
  const queryClient = useQueryClient()
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [formData, setFormData] = useState<LoginPayload>({ email: "", password: "" })
  const [formError, setFormError] = useState<string>("")

  const loginMutation = useMutation({
    mutationFn: LoginAdmin,
    onSuccess: (data) => {
      if (data.admin) {
        queryClient.setQueryData(["admin", "me"], data.admin)
      }
      router.push("/dashboard");
      router.refresh();
    }
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
    if (formError) {
      setFormError("")
    }
    if (loginMutation.isError) {
      loginMutation.reset()
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormError("")

    if (!formData.email.trim() || !formData.password.trim()) {
      setFormError("Please enter both email & password!")
      return;
    }

    const payload = {
      email: formData.email.trim(),
      password: formData.password,
    }

    loginMutation.mutate(payload)
  }

  const visibleError = formError || (loginMutation.isError ? loginMutation.error.message : "")

  return (
    <form onSubmit={handleSubmit} className="space-y-5 " noValidate >

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-zinc-300" >Email Address</label>
        <div className="relative">
          <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
          <input type="email" id="email" name="email" autoComplete="email" placeholder="Enter Email Address"
            className="w-full rounded-lg focus:shadow-[0_0_16px_rgba(212,175,55,0.22)] focus:border-[#E5C158]/80 border border-zinc-800 bg-[#0d0d10] py-4 pr-4 pl-10 text-md text-zinc-100 placeholder-zinc-600 focus:outline-none"
            value={formData.email} onChange={handleChange} />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-zinc-300" >Password</label>
        <div className="relative " >
          <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
          <input type={showPassword ? "text" : "password"} id="password" name="password" autoComplete="current-password" placeholder="Enter Password"
            className="w-full rounded-lg focus:shadow-[0_0_16px_rgba(212,175,55,0.22)] focus:border-[#E5C158]/80 border border-zinc-800 bg-[#0d0d10] py-4 pr-10 pl-10 text-md text-zinc-100 placeholder-zinc-600 focus:outline-none"
            value={formData.password} onChange={handleChange} />
          <button type="button" onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide Password" : "Show Password"}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
          >{showPassword ? <EyeOff className="h-5 w-5 text-[#D4AF37] " /> : <Eye className="h-5 w-5 text-[#D4AF37] " />}</button>
        </div>
      </div>

      {visibleError && <div role="alert" className="rounded-lg border border-red-500/30 bg-red-950/30 px-3.5 py-2.5 text-xs text-red-300" >{visibleError}</div>}

      <button type="submit" disabled={loginMutation.isPending}
        className="w-full rounded-lg shadow-[0_8px_28px_rgba(212,175,55,0.28)] hover:shadow-[0_10px_34px_rgba(212,175,55,0.42)]
        bg-gradient-to-r from-[#C59B27] via-[#D4AF37] to-[#B68D1E] py-2.5 font-semibold text-white tracking-wider text-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loginMutation.isPending ? "Signing In..." : "Enter Atelier Workspace →"}
      </button>

    </form>
  )

}