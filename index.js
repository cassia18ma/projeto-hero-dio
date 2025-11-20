class Hero {
    name;
    age;
    type;

    constructor(name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    }

    attack() {
        let attackType;
        if (this.type === "mago") {
            attackType = "magia";
        } else if (this.type === "guerreiro") {
            attackType = "espada";
        } else if (this.type === "monge") {
            attackType = "artes marciais";
        } else if (this.type === "ninja") {
            attackType = "shuriken";
        } else {
            console.log(`Insira um tipo válido!`);
            return;
        }

        console.log(`O ${this.type} atacou usando ${attackType}.`);
    }
}

let hero1 = new Hero("Luxen", 500, "mago");
let hero2 = new Hero("Shenzo", 1000, "monge");
let hero3 = new Hero("Ragnor", 700, "guerreiro");
let hero4 = new Hero("Noxen", 1500, "ninja");
let hero5 = new Hero("Solari", 1500, "fada");

hero1.attack();
hero2.attack();
hero3.attack();
hero4.attack();
hero5.attack();
