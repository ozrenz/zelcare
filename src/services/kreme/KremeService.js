import { kreme } from "./KremePodaci";

// 1/4 Read od CRUD
async function get(){
    return {data: [...kreme]}
}

async function getBySifra(sifra) {
    return {data: kreme.find(k => k.sifra === parseInt(sifra))}
}

// 2/4 Create od CRUD
async function dodaj(krema){
    if(kreme.length === 0){
        krema.sifra = 1
    } else {
        krema.sifra = kreme[kreme.length - 1].sifra + 1
    }
    kreme.push(krema)
}

// 3/4 Update od CRUD
async function promjeni(sifra, krema) {
    const index = nadiIndex(sifra)
    kreme[index] = {...kreme[index], ...krema}
}

function nadiIndex(sifra){
    return kreme.findIndex(k => k.sifra === parseInt(sifra))
}

// 4/4 Delete od CRUD
async function obrisi(sifra) {
    const index = nadiIndex(sifra)
    kreme.splice(index, 1)
}

export default{
    get,
    getBySifra,
    dodaj,
    promjeni,
    obrisi
}
