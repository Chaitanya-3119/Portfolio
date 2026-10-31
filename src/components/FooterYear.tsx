import { cacheLife } from "next/cache";

export default async function FooterYear() {
  "use cache";
  cacheLife("days");

  return <>{new Date().getFullYear()}</>;
}
