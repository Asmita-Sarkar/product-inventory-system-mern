// src/components/NavbarComponent.tsx
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const NavbarComponent = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        {/* Brand (acts like NavLink so "active" rules apply if needed) */}
        <Navbar.Brand as={NavLink} to="/" end>
          Inventory
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Left links */}
          <Nav className="me-auto">
            {/* "end" ensures exact match for root "/" */}
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/products">
              Products
            </Nav.Link>

            <Nav.Link as={NavLink} to="/add-product">
              Add Product
            </Nav.Link>
          </Nav>

          {/* Right side actions */}
          <Nav className="ms-auto align-items-center">
            {/* optional: quick search / count / buttons */}
            <Button
              as={NavLink as any}
              to="/add-product"
              variant="outline-light"
              size="sm"
              className="me-2"
            >
              + Add Product
            </Button>

            <Button variant="outline-light" size="sm">
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
