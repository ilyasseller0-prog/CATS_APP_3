import {useState} from "react";
import {useEffect} from "react";
import {Card, Col , Row, Container} from 'react-bootstrap';
import '../src/App.css'


const Cats = () =>
{
    const apiUrl = 'https://api.thecatapi.com/v1/images/search?limit=5';
    const apiKey = 'live_ihKRPSFXWxMZhhWLvwmxpAduwCn0AJkQ88d692bErhhZZjiq4Cxkbap94FneCZ5K';
    const [cats,setCats] = useState({});
   
 const requestCats = async () =>
 {
    const headers =
    {
        'Content-type': 'application/json',
        'x-api-key': apiKey,

    };
    try
    {
    const apiResponse = await fetch (apiUrl, {headers});
    const jsonResult = await apiResponse.json();
    console.log(jsonResult);
    setCats(jsonResult);
    } catch (error)
    {
       
        console.error(error.message)
    }

    
 }
 useEffect(() =>
{
    requestCats();
}, []);
return(



    <>
    <Container>
        <Row className="justify-content-center">
    {Object.values(cats).map(cat => (
        <Col key = {cat.id}>
            <Card>
                
                <Card.Body>
                
            
                    <Card.Img  src={cat.url} width ={300} height ={200} className="rounded" />                
                       <a href="#features" className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
        <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
      </svg>
      Лайк
    </a>
             
                </Card.Body>

            </Card>
        </Col>


    ))}
    </Row>
    </Container>
    </>

)
}
export default Cats;
