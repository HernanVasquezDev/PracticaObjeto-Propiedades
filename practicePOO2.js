class Contenido {
    constructor(titulo, genero, anio) {
        this.titulo = titulo,
        this.genero = genero,
        this.anio = anio,
        this.disponible = true;
    }
    
    ficha() {
        return `${this.titulo} | ${this.genero} | ${this.anio}`;
    }

    retirar() {
        this.disponible = false;
        return `${this.titulo} ha sido retirado`
    }
    estado() {
        return this.disponible ? "Disponible" : "Retirado"
    }
}

class Pelicula extends Contenido {
    constructor(titulo, genero, anio, duracion) {
        super(titulo, genero, anio);
        this.duracion = duracion;
    }

    duracionFormateada() {
        const horas = Math.floor(this.duracion / 60);
        const minutos = this.duracion % 60;
        return `${horas}h, ${minutos}min`;
    }
    ficha(){
        return `${super.ficha()} | Duracion: ${this.duracionFormateada()};`
    }
}

class Serie extends Contenido {
    constructor(titulo, genero, anio, temporadas) {
        super(titulo, genero, anio);
        this.temporadas = temporadas;
        this.episodiosPorTemporada = [];
    }

    registrarEpisodios(cantidad) {
        this.episodiosPorTemporada.push(cantidad);
    }

    totalEpisodios() {
        return this.episodiosPorTemporada.reduce((acc, ep) => acc + ep, 0);
        //esta funcion nos permite recorrer item por item y acumular el resultado asi evitamos redundancias con otroas funciones que accedan a los mismo datos.
    }

    ficha() {
        return `${super.ficha()} | Temporadas: ${this.temporadas} | Episodios: ${this.totalEpisodios()}`;
    }
}


const peli1 = new Pelicula("Matrix", "Sci-Fi", 1999, 136);
const peli2 = new Pelicula("Buscando a Nemo", "Aventura", 100);
const serie1 = new Serie("GOT", "Sci-Fi", 2012, 5, 20);
const serie2 = new Serie("The Originals", 2013, 5, 92);

console.log(peli1.ficha());
serie1.registrarEpisodios(195);
console.log(serie1.ficha());

peli1.retirar();
console.log(peli1.estado());
console.log(peli1.ficha());


const catalogo = [
    peli1,
    peli2,
    new Pelicula("Avatar", "Sci-Fi", 2009, 162),
    serie1,
    serie2,
    new Serie("The Office", "Comedia", 2005, 9)
];
catalogo[5].registrarEpisodios(20);

for (let item of catalogo) {
    console.log(item.ficha());
}

catalogo[0].retirar();
catalogo[2].retirar();

console.log(catalogo[0].estado());
console.log(catalogo[2].estado());

let disponible = 0;

for (let item of catalogo) {
    if (item.disponible){
        disponible ++;
    }
}
console.log("Disponibles", disponible);
