import { useEffect, useState } from "react"
import KremeService from "../../services/kreme/KremeService"
import { Button, Table } from "react-bootstrap"
import { GrValidate } from "react-icons/gr"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function KremePregled(){

    const navigate = useNavigate()
    const [kreme, setKreme] = useState([])

    useEffect(()=>{
        ucitajKreme()
    },[])

    async function ucitajKreme() {
        await KremeService.get().then((odgovor)=>{
            setKreme(odgovor.data)
        })
    }

    async function obrisi(sifra) {
        if(!confirm('Sigurno obrisati kremu?')){
            return
        }
        await KremeService.obrisi(sifra)
        ucitajKreme()
    }

    return(
        <>
        <Link to={RouteNames.KREME_NOVA} className="btn btn-success w-100 my-3">
            Dodaj novu kremu
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Naziv</th>
                    <th>Kategorija</th>
                    <th>CBD (mg)</th>
                    <th>Volumen (ml)</th>
                    <th>Dostupna</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {kreme && kreme.map((krema)=>(
                    <tr key={krema.sifra} className={krema.dostupna ? 'krema-dostupna' : ''}>
                        <td>{krema.naziv}</td>
                        <td>{krema.kategorija}</td>
                        <td>{krema.kolicinaCBD}</td>
                        <td>{krema.volumen}</td>
                        <td style={{textAlign: 'center'}}>
                            <GrValidate
                                size={25}
                                color={krema.dostupna ? 'green' : 'red'}
                            />
                        </td>
                        <td>
                            <Button onClick={()=>{navigate(`/kreme/${krema.sifra}`)}}>
                                Promjeni
                            </Button>
                            &nbsp;&nbsp;
                            <Button variant="danger" onClick={()=>{obrisi(krema.sifra)}}>
                                Obrisi
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        </>
    )
}
