import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import KremeService from "../../services/kreme/KremeService"

export default function KremaNova(){

    const navigate = useNavigate()

    async function dodaj(krema){
        await KremeService.dodaj(krema).then(()=>{
            navigate(RouteNames.KREME)
        })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const podaci = new FormData(e.target)
        dodaj({
            naziv: podaci.get('naziv'),
            kategorija: podaci.get('kategorija'),
            kolicinaCBD: parseInt(podaci.get('kolicinaCBD')),
            volumen: parseInt(podaci.get('volumen')),
            dostupna: podaci.get('dostupna') === 'on'
        })
    }

    return (
        <>
            <h3>Unos nove kreme</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv i sastojci</Form.Label>
                    <Form.Control type="text" name="naziv" required />
                </Form.Group>

                <Form.Group controlId="kategorija">
                    <Form.Label>Kategorija</Form.Label>
                    <Form.Select name="kategorija">
                        <option>Lice</option>
                        <option>Tijelo</option>
                        <option>Bolovi</option>
                        <option>Suncanje</option>
                        <option>Njega</option>
                        <option>Kosa</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="kolicinaCBD">
                    <Form.Label>Kolicina CBD (mg)</Form.Label>
                    <Form.Control type="number" name="kolicinaCBD" min="0" />
                </Form.Group>

                <Form.Group controlId="volumen">
                    <Form.Label>Volumen (ml)</Form.Label>
                    <Form.Select name="volumen">
                        <option value="15">15 ml</option>
                        <option value="30">30 ml</option>
                        <option value="50">50 ml</option>
                        <option value="75">75 ml</option>
                        <option value="100">100 ml</option>
                        <option value="150">150 ml</option>
                        <option value="200">200 ml</option>
                        <option value="250">250 ml</option>
                        <option value="300">300 ml</option>
                        <option value="400">400 ml</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="dostupna">
                    <Form.Check label="Dostupna" name="dostupna" />
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.KREME} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Dodaj kremu
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
