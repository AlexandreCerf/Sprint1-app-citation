"use client"

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteCitationAction } from "./citations/new/citations.action";
import { Trash2 } from "lucide-react";

export function DeleteCitationButton(props: { id: number }) {
  const [isConfirm, setIsConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const onDelete = async () => {
    setIsLoading(true);
    const result = await deleteCitationAction(props.id);
    setIsLoading(false);
    if (result.message) {
      router.refresh();
    }
  };

  return (
    <Button
      onClick={() => {
        if (isConfirm) {
          onDelete();
        } else {
          setIsConfirm(true);
          setTimeout(() => setIsConfirm(false), 3000);
        }
      }}
      variant={isConfirm ? "destructive" : "outline"}
      size="sm"
      className="flex items-center gap-2 transition-all duration-200"
      disabled={isLoading}
      aria-label={isConfirm ? "Confirmer la suppression" : "Supprimer la citation"}
    >
      <Trash2 className="w-4 h-4" />
      {isConfirm ? "Confirmer" : "Supprimer"}
    </Button>
  );
}
