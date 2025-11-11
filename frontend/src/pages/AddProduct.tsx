import { useEffect, useState } from 'react';
import Select from 'react-select';
import { Button, Form, Container, Spinner } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { fetchCategories } from '../redux/category/thunk';
import { createProduct } from '../redux/product/thunk';

interface CategoryOption {
  value: number;
  label: string;
}

export default function AddProduct() {
  const dispatch = useAppDispatch();
  const { items: categories, loading } = useAppSelector((state) => state.category);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState<number | ''>('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryOption[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<CategoryOption[]>([]);

  // Fetch categories on mount
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !description || !quantity || selectedCategories.length === 0) {
      alert('Please fill in all fields and select at least one category.');
      return;
    }

    const productData = {
      name,
      description,
      quantity,
      categories: selectedCategories.map((c) => c.value),
    };

    console.log('Product to save:', productData);
    try {
      await dispatch(createProduct(productData));
      setName('');
      setDescription('');
      setQuantity('');
      setSelectedCategories([]);
      alert('Product created successfully!');
    } catch (error) {
      console.log({error});
    }
    

    // Reset form optimistically

  };

  // Update category options
  useEffect(() => {
    if (categories.length > 0) {
      const options: CategoryOption[] = categories.map((c) => ({ value: c.id || 0, label: c.name || '' }));
      setCategoryOptions(options);
    }
  }, [categories]);



  if (loading) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h3>Add Product</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Quantity</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter quantity"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Categories</Form.Label>
          <Select
            isMulti
            options={categoryOptions}
            value={selectedCategories}
            onChange={(selected) => setSelectedCategories(selected as CategoryOption[])}
            placeholder="Select categories..."
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Save
        </Button>
      </Form>
    </Container>
  );
}
