import Product from "./Product";
function ProductTab() {
  let styles = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  };
  return (
    <div style={styles}>
      <Product title="Apple Pencil" idx={0} />
      <Product title="Zebronics Keyboard" idx={1} />
      <Product title="extension Board" idx={2} />
      <Product title="Mobile-Realme 15 5G" idx={3} />
    </div>
  );
}
export default ProductTab;
