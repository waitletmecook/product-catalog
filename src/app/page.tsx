import { products } from '@/data/products';
import { ProductList } from '@/components/ProductList';

export default function Home() {
  // Данные передаются из серверного компонента в клиентский через пропсы
  return (
    <main className="min-h-screen bg-gray-50">
      <ProductList products={products} />
    </main>
  );
}