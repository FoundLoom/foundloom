import { redirect } from "next/navigation";
import { routes } from "@/lib/content";

export default function PocketPairRedirectPage() {
  redirect(routes.pocketpair);
}
