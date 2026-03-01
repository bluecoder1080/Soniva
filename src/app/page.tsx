"use client"

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Home() {
  return (
    <div>
      <Button variant="destructive" onClick={() => {toast.success("Hello World")}}>Click Me !!</Button>
    </div>
  );
}
