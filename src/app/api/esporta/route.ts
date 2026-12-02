import { generaCsv, generaDumpSql, nomeFile, raccogliDati } from "@/lib/esporta";

export const dynamic = "force-dynamic";

type Formato = "json" | "sql" | "csv";

export async function GET(req: Request) {
  const formato = (new URL(req.url).searchParams.get("formato") ?? "json") as Formato;

  if (formato === "sql") {
    const sql = await generaDumpSql();
    return new Response(sql, {
      headers: {
        "Content-Type": "application/sql; charset=utf-8",
        "Content-Disposition": `attachment; filename="${nomeFile("sql")}"`,
        "Cache-Control": "no-store",
      },
    });
  }

  if (formato === "csv") {
    const csv = await generaCsv();
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${nomeFile("csv")}"`,
        "Cache-Control": "no-store",
      },
    });
  }

  const dati = await raccogliDati();
  return new Response(JSON.stringify(dati, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${nomeFile("json")}"`,
      "Cache-Control": "no-store",
    },
  });
}
