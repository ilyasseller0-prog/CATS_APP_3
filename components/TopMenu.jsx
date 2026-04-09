import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';



const TopMenu = () =>
{
    return(
<Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home"></Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Все Котики</Nav.Link>
            <Nav.Link href="#features">Любимые котики</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    )
}
export default TopMenu