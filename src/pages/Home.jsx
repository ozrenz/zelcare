import { IME_APLIKACIJE } from "../constants";

export default function Home(){
    return(
        <div style={{textAlign: 'center', maxWidth: '900px', margin: '40px auto'}}>
            <img
                src="/zelcare.png"
                alt="ZelCare"
                className="hero-slika"
                style={{width: '100%', borderRadius: '8px'}}
            />
        </div>
    )
}
