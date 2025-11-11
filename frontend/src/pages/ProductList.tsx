import { useEffect, useState } from 'react';
import { Table, Button, Form, Container, Spinner, Row, Col } from 'react-bootstrap';
import Select from 'react-select';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { fetchProducts, deleteProduct } from '../redux/product/thunk';
import { fetchCategories } from '../redux/category/thunk';

interface CategoryOption {
  value: number;
  label: string;
}

const ProductList = () => {
  const dispatch = useAppDispatch();
  const { items: products, loading: productLoading } = useAppSelector((state) => state.product);
  const { items: categories, loading: categoryLoading } = useAppSelector((state) => state.category);

  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryOption[]>([]);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  // Map categories for react-select
  const categoryOptions: CategoryOption[] = categories.map((c) => ({
    value: c.id || 0,
    label: c.name || '',
  }));

  // Filter products based on search and category
  const filteredProducts = products.filter((p) => {
    const matchesName = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategories.length === 0 ||
      p.categories.some((cat: any) => selectedCategories.some((sel) => sel.value === cat.id));
    return matchesName && matchesCategory;
  });

  if (productLoading || categoryLoading) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h3>📦 All Products</h3>

      {/* Search + Category Filter */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Search by product name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col md={6}>
          <Select
            isMulti
            options={categoryOptions}
            value={selectedCategories}
            onChange={(selected) => setSelectedCategories(selected as CategoryOption[])}
            placeholder="Filter by categories..."
          />
        </Col>
      </Row>

      {/* Products Table */}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Description</th>
            <th>Quantity</th>
            <th>Categories</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center">
                No products found.
              </td>
            </tr>
          ) : (
            filteredProducts.map((p, idx) => (
              <tr key={p.id}>
                <td>{idx + 1}</td>
                <td>{p.name}</td>
                <td>{p.description}</td>
                <td>{p.quantity}</td>
                <td>{p.categories.map((c: any) => c.name).join(', ')}</td>
                <td>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(Number(p.id))}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default ProductList;
