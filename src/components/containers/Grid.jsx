function Grid({
  children,
  columns,
  rows,
  gap = "0px",
  columnGap,
  rowGap,
  justifyItems,
  alignItems,
  justifyContent,
  alignContent,
  margin,
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: columns,
        gridTemplateRows: rows,
        gap: gap,
        rowGap: gap,
        columnGap: gap,
        alignItems,
        justifyItems,
        justifyContent,
        alignContent,
        margin: margin,
      }}
    >
      {children}
    </div>
  );
}

export default Grid;
