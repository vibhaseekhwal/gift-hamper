import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/productRoute";

import Detail from "../DetailPage/Detail";
import Review from "../DetailPage/Review";
import RelatedProducts from "../DetailPage/RelatedProducts";

const DetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product)
    return <p className="text-center py-20">Loading...</p>;

  return (
    <div>
      <Detail product={product} />
      <Review product={product} />
      <RelatedProducts product={product} />
    </div>
  );
};

export default DetailPage;
