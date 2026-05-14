import { useSearchParams } from "react-router-dom";

function Products() {
  const [searchParams] = useSearchParams();

  const search = searchParams.get("search");

  return (
    <div>
      <h2>Search Result: {search}</h2>
    </div>
  );
}

export default Products;