"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import RejectReasonForm from "@/components/forms/RejectReasonForm";

export default function RejectModal({
  open,
  onClose,
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={onClose}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Reject Content
          </DialogTitle>
        </DialogHeader>

        <RejectReasonForm
          onClose={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}