import { TableView, tableMetadata } from "@/views/TableView";

export const metadata = tableMetadata("en");

export default function Page() {
  return <TableView lang="en" />;
}
