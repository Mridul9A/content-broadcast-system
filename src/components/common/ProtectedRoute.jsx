"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import Loader from "@/components/common/Loader";

import { useAuth } from "@/hooks/useAuth";

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const router = useRouter();

  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth();

  useEffect(() => {
    // Wait until auth state loads
    if (loading) return;

    // Not logged in
    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    // Role not allowed
    if (
      allowedRoles.length > 0 &&
      !allowedRoles.includes(user?.role)
    ) {
      router.push("/auth/login");
    }
  }, [
    loading,
    isAuthenticated,
    user,
    router,
    allowedRoles,
  ]);

  // Loading auth state
  if (loading) {
    return <Loader />;
  }

  // Block unauthorized render
  if (
    !isAuthenticated ||
    (allowedRoles.length > 0 &&
      !allowedRoles.includes(user?.role))
  ) {
    return null;
  }

  return children;
}