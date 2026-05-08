"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { uploadSchema } from "@/lib/validators/upload.schema";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { toast } from "sonner";

export default function UploadContentForm() {
  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(uploadSchema),
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
    ];

    if (!validTypes.includes(file.type)) {
      toast.error("Invalid file type");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Max file size is 10MB");
      return;
    }

    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async () => {
    try {
      toast.success("Content uploaded");
    } catch (error) {
      toast.error("Upload failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <div>
        <Input
          placeholder="Title"
          {...register("title")}
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-500">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <Input
          placeholder="Subject"
          {...register("subject")}
        />

        {errors.subject && (
          <p className="mt-1 text-sm text-red-500">
            {errors.subject.message}
          </p>
        )}
      </div>

      <Textarea
        placeholder="Description"
        {...register("description")}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          type="datetime-local"
          {...register("startTime")}
        />

        <Input
          type="datetime-local"
          {...register("endTime")}
        />
      </div>

      <Input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      {preview && (
        <img
          src={preview}
          alt="preview"
          className="h-60 w-full rounded-xl object-cover"
        />
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? "Uploading..."
          : "Upload Content"}
      </Button>
    </form>
  );
}