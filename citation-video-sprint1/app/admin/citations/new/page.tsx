"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { createCitationAction } from "./citations.action";

export default function Page() {

  const createCitation = async (FormData: FormData) => {

    const json = await createCitationAction({
        author: String(FormData.get("author")),
        text : String(FormData.get("text"))
    })

    if(json.error){
        alert(json.error)
    }
  };
  return (
    <Card className="shadow-sm border border-border/40">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold tracking-tight">
          Créer une citation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          action={async (formData) => {
            await createCitation(formData);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Citation</Label>
            <Input name="text" placeholder="Entrez la citation..." />
          </div>
          <div className="space-y-1.5">
            <Label>Auteur</Label>
            <Input name="author" placeholder="Entrez l’auteur..." />
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button disabled={pending} type="submit" className="w-full mt-2">
      {pending ? "Chargement..." : "Submit"}
    </Button>
  );
};
