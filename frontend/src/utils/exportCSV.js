export const exportCSV = (rows, filename = "data.csv") => {
  if (!rows.length) return;

  const headers = Object.keys(rows[0]).join(",");

  const values = rows.map((r) =>
    Object.values(r)
      .map((v) => `"${v ?? ""}"`)
      .join(",")
  );

  const csv = [headers, ...values].join("\n");

  const blob = new Blob([csv], { type: "text/csv" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};
