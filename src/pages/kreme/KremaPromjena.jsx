import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import KremeService from "../../services/kreme/KremeService"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"

export default function KremaPromjena(){

    const navigate = useNavigate()
    const params = useParams()
    const [krema, setKrema] = useState({})
    const [dostupna, setDostupna] = useState(false)

    useEffect(()=>{
        ucitajKremu()
    },[])

    async function ucitajKremu() {
        await KremeService.getBySifra(params.sifra).then((odgovor)=>{
            setKrema(odgovor.data)
            setDostupna(odgovor.data.dostupna)
        })
    }

    async function promjeni(krema) {
        await KremeService.promjeni(params.sifra, krema).then(()=>{
            navigate(RouteNames.KREME)
        })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const podaci = new FormData(e.target)
        promjeni({
            naziv: podaci.get('naziv'),
            kategorija: podaci.get('kategorija'),
            kolicinaCBD: parseInt(podaci.get('kolicinaCBD')),
            volumen: parseInt(podaci.get('volumen')),
            dostupna: dostupna
        })
    }

    return(
        <>
            <h3>Promjena kreme</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv i sastojci</Form.Label>
                    <Form.Control type="text" name="naziv" required
                    defaultValue={krema.naziv}/>
                </Form.Group>

                <Form.Group controlId="kategorija">
                    <Form.Label>Kategorija</Form.Label>
                    <Form.Select name="kategorija"
                    value={krema.kategorija || ''}
                    onChange={(e)=>setKrema({...krema, kategorija: e.target.value})}>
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
                    <Form.Control type="number" name="kolicinaCBD" min="0"
                    defaultValue={krema.kolicinaCBD}/>
                </Form.Group>

                <Form.Group controlId="volumen">
                    <Form.Label>Volumen (ml)</Form.Label>
                    <Form.Select name="volumen"
                    value={krema.volumen || ''}
                    onChange={(e)=>setKrema({...krema, volumen: parseInt(e.target.value)})}>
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
                    <Form.Check label="Dostupna" name="dostupna"
                    checked={dostupna}
                    onChange={(e)=>{setDostupna(e.target.checked)}}/>
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.KREME} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Promjeni kremu
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
