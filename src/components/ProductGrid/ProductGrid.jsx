import './ProductGrid.css'
import ProductCard from '../ProductCard/ProductCard'
function ProductGrid({ products }) {
  // console.log(products)
  return (
    <section aria-labelledby="catalog-heading">
      <h2 id="catalog-heading">Product catalog</h2>
      {/* TODO: Accept products as a prop and use map() to render ProductCard components. */}
      {/* {products.map(p => <h1>{p.name}</h1>)} */}
      {products.map((p => (<ProductCard key={p.id}/>)))}
    </section>
  )
}

export default ProductGrid
