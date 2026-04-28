import EditProductView from './EditProductView';

export default function Page({ params }) {
  const { id } = params;
  return <EditProductView productId={id} />;
}
