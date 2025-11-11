import Select from 'react-select';
import { useEffect, useState } from 'react';
import { Table, Button, Form, Container, Spinner, Row, Col, Badge, Pagination } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { fetchProducts, deleteProduct } from '../redux/product/thunk';
import { fetchCategories } from '../redux/category/thunk';

interface CategoryOption {
  value: number;
  label: string;
}

const ProductList = () => {
  const dispatch = useAppDispatch();
  const { items: products, loading: productLoading, total } = useAppSelector((state) => state.product);
  const { items: categories, loading: categoryLoading } = useAppSelector((state) => state.category);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryOption[]>([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300); // 300ms delay
    return () => clearTimeout(handler);
  }, [search]);


  useEffect(() => {
    dispatch(fetchProducts({ page, limit, search, categories: [] }));
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const categoryIds = selectedCategories.map((c) => c.value);
    dispatch(fetchProducts({ page, limit, search: debouncedSearch, categories: categoryIds }));
  }, [dispatch, page, limit, debouncedSearch, selectedCategories]);

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      // dispatch(deleteProduct(id));
        dispatch(deleteProduct(id)).then(() => {
        // refetch products after deletion
        const categoryIds = selectedCategories.map((c) => c.value);
        dispatch(fetchProducts({ page, limit, search, categories: categoryIds }));
      });
    }
  };

  // Map categories for react-select
  const categoryOptions: CategoryOption[] = categories.map((c) => ({
    value: c.id || 0,
    label: c.name || '',
  }));

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= total) {
      setPage(newPage);
    }
  };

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
          {products.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center">
                No products found.
              </td>
            </tr>
          ) : (
            products.map((p, idx) => (
              <tr key={p.id}>
                <td>{idx + 1}</td>
                <td>{p.name}</td>
                <td>{p.description}</td>
                <td>{p.quantity}</td>
                <td>
                  {p.categories.map((c: any) => (
                    <Badge key={c.id} bg="secondary" className="me-1">
                      {c.name}
                    </Badge>
                  ))}
                </td>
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
      <Pagination className="justify-content-center">
        <Pagination.Prev onClick={() => handlePageChange(page - 1)} disabled={page === 1} />
        {[...Array(totalPages)].map((_, i) => (
          <Pagination.Item key={i} active={page === i + 1} onClick={() => handlePageChange(i + 1)}>
            {i + 1}
          </Pagination.Item>
        ))}
        <Pagination.Next onClick={() => handlePageChange(page + 1)} disabled={page === totalPages} />
      </Pagination>
    </Container>
  );
};

export default ProductList;
