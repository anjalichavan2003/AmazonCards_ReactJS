import "./Product.css";
import Price from "./Price";
function Product({ title, idx }) {
  let oldPrices = ["30,000", "999", "600", "35,000"];
  let newPrices = ["20,000", "499", "359", "25,000"];
  let description = [
    ["Designed for ipad", "Light-Weight pencil"],
    ["Best keyboard", "Keys are very Smooth"],
    ["Good Extenstion Board", "2 meter Cable"],
    ["In Budget Mobile", "Camera Qulity Better"],
  ];
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}
export default Product;
