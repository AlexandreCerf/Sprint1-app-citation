import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function Home() {
  return (
    <Card className="">
      <CardHeader>
        <CardTitle> /admin</CardTitle>
      </CardHeader>
      <CardContent>
        <Link
          href="/admin"
          className={buttonVariants({ size: "lg", variant: "outline" })}
        >
          /admin
        </Link>
      </CardContent>
    </Card>
  );
}
