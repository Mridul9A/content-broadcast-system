"use client";

import { useEffect, useState } from "react";

import Loader from "@/components/common/Loader";
import EmptyState from "@/components/common/EmptyState";

export default function LivePage({ params }) {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setContent({
        title: "Physics Live Notes",
        subject: "Physics",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200",
      });

      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (!content) {
    return (
      <EmptyState message="No content available" />
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6">
        <h1 className="text-4xl font-bold">
          {content.title}
        </h1>

        <p className="mt-2 text-gray-500">
          Subject: {content.subject}
        </p>
      </div>

      <img
        src={content.image}
        alt={content.title}
        className="w-full rounded-2xl shadow-lg"
      />
    </div>
  );
}