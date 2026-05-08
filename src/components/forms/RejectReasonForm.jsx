"use client";

import { useState } from "react";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { toast } from "sonner";

export default function RejectReasonForm({
  onClose,
}) {
  const [reason, setReason] = useState("");

  const handleReject = () => {
    if (!reason.trim()) {
      toast.error(
        "Rejection reason is required"
      );

      return;
    }

    toast.success("Content rejected");

    onClose();
  };

  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Enter rejection reason..."
        value={reason}
        onChange={(e) =>
          setReason(e.target.value)
        }
      />

      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="destructive"
          onClick={handleReject}
        >
          Reject Content
        </Button>
      </div>
    </div>
  );
}