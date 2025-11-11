import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { DeleteCitationButton } from "./delete-citation-button";

export default async function Page() {
  const citations = await prisma.citation.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <Card className="shadow-md border border-border/40">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight">Page Admin</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {citations.map((citation) => (
          <Card
            key={citation.id}
            className="p-4 border border-border/30 rounded-md shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <p className="text-gray-800 font-medium mb-2">"{citation.text}"</p>
            <p className="text-gray-500 text-sm text-right">Auteur: {citation.author}</p>
            <DeleteCitationButton id={citation.id} />
          </Card>
        ))}

        <Link
          className={buttonVariants({ size: "lg", variant: "outline" }) + " mt-4 self-start"}
          href="/admin/citations/new"
        >
          Créer une nouvelle citation
        </Link>
      </CardContent>
    </Card>
  );
}
