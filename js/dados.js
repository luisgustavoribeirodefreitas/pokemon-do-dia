// Gerado por scripts/gerar-dados.js
const POKEMONS = [
  {
    "id": 1,
    "nome": "bulbasaur",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 7,
    "peso": 69,
    "cor": "green"
  },
  {
    "id": 2,
    "nome": "ivysaur",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 130,
    "cor": "green"
  },
  {
    "id": 3,
    "nome": "venusaur",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 20,
    "peso": 1000,
    "cor": "green"
  },
  {
    "id": 4,
    "nome": "charmander",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 85,
    "cor": "red"
  },
  {
    "id": 5,
    "nome": "charmeleon",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 190,
    "cor": "red"
  },
  {
    "id": 6,
    "nome": "charizard",
    "tipos": [
      "fire",
      "flying"
    ],
    "geracao": 1,
    "altura": 17,
    "peso": 905,
    "cor": "red"
  },
  {
    "id": 7,
    "nome": "squirtle",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 5,
    "peso": 90,
    "cor": "blue"
  },
  {
    "id": 8,
    "nome": "wartortle",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 225,
    "cor": "blue"
  },
  {
    "id": 9,
    "nome": "blastoise",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 855,
    "cor": "blue"
  },
  {
    "id": 10,
    "nome": "caterpie",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 29,
    "cor": "green"
  },
  {
    "id": 11,
    "nome": "metapod",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 1,
    "altura": 7,
    "peso": 99,
    "cor": "green"
  },
  {
    "id": 12,
    "nome": "butterfree",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 320,
    "cor": "white"
  },
  {
    "id": 13,
    "nome": "weedle",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 32,
    "cor": "brown"
  },
  {
    "id": 14,
    "nome": "kakuna",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 100,
    "cor": "yellow"
  },
  {
    "id": 15,
    "nome": "beedrill",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 295,
    "cor": "yellow"
  },
  {
    "id": 16,
    "nome": "pidgey",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 18,
    "cor": "brown"
  },
  {
    "id": 17,
    "nome": "pidgeotto",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 300,
    "cor": "brown"
  },
  {
    "id": 18,
    "nome": "pidgeot",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 395,
    "cor": "brown"
  },
  {
    "id": 19,
    "nome": "rattata",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 35,
    "cor": "purple"
  },
  {
    "id": 20,
    "nome": "raticate",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 7,
    "peso": 185,
    "cor": "brown"
  },
  {
    "id": 21,
    "nome": "spearow",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 20,
    "cor": "brown"
  },
  {
    "id": 22,
    "nome": "fearow",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 380,
    "cor": "brown"
  },
  {
    "id": 23,
    "nome": "ekans",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 20,
    "peso": 69,
    "cor": "purple"
  },
  {
    "id": 24,
    "nome": "arbok",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 35,
    "peso": 650,
    "cor": "purple"
  },
  {
    "id": 25,
    "nome": "pikachu",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 60,
    "cor": "yellow"
  },
  {
    "id": 26,
    "nome": "raichu",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 300,
    "cor": "yellow"
  },
  {
    "id": 27,
    "nome": "sandshrew",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 120,
    "cor": "yellow"
  },
  {
    "id": 28,
    "nome": "sandslash",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 295,
    "cor": "yellow"
  },
  {
    "id": 29,
    "nome": "nidoran-f",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 70,
    "cor": "blue"
  },
  {
    "id": 30,
    "nome": "nidorina",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 200,
    "cor": "blue"
  },
  {
    "id": 31,
    "nome": "nidoqueen",
    "tipos": [
      "poison",
      "ground"
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 600,
    "cor": "blue"
  },
  {
    "id": 32,
    "nome": "nidoran-m",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 5,
    "peso": 90,
    "cor": "purple"
  },
  {
    "id": 33,
    "nome": "nidorino",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 9,
    "peso": 195,
    "cor": "purple"
  },
  {
    "id": 34,
    "nome": "nidoking",
    "tipos": [
      "poison",
      "ground"
    ],
    "geracao": 1,
    "altura": 14,
    "peso": 620,
    "cor": "purple"
  },
  {
    "id": 35,
    "nome": "clefairy",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 75,
    "cor": "pink"
  },
  {
    "id": 36,
    "nome": "clefable",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 400,
    "cor": "pink"
  },
  {
    "id": 37,
    "nome": "vulpix",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 99,
    "cor": "brown"
  },
  {
    "id": 38,
    "nome": "ninetales",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 199,
    "cor": "yellow"
  },
  {
    "id": 39,
    "nome": "jigglypuff",
    "tipos": [
      "normal",
      "fairy"
    ],
    "geracao": 1,
    "altura": 5,
    "peso": 55,
    "cor": "pink"
  },
  {
    "id": 40,
    "nome": "wigglytuff",
    "tipos": [
      "normal",
      "fairy"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 120,
    "cor": "pink"
  },
  {
    "id": 41,
    "nome": "zubat",
    "tipos": [
      "poison",
      "flying"
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 75,
    "cor": "purple"
  },
  {
    "id": 42,
    "nome": "golbat",
    "tipos": [
      "poison",
      "flying"
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 550,
    "cor": "purple"
  },
  {
    "id": 43,
    "nome": "oddish",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 5,
    "peso": 54,
    "cor": "blue"
  },
  {
    "id": 44,
    "nome": "gloom",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 86,
    "cor": "blue"
  },
  {
    "id": 45,
    "nome": "vileplume",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 186,
    "cor": "red"
  },
  {
    "id": 46,
    "nome": "paras",
    "tipos": [
      "bug",
      "grass"
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 54,
    "cor": "red"
  },
  {
    "id": 47,
    "nome": "parasect",
    "tipos": [
      "bug",
      "grass"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 295,
    "cor": "red"
  },
  {
    "id": 48,
    "nome": "venonat",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 300,
    "cor": "purple"
  },
  {
    "id": 49,
    "nome": "venomoth",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 125,
    "cor": "purple"
  },
  {
    "id": 50,
    "nome": "diglett",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 1,
    "altura": 2,
    "peso": 8,
    "cor": "brown"
  },
  {
    "id": 51,
    "nome": "dugtrio",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 1,
    "altura": 7,
    "peso": 333,
    "cor": "brown"
  },
  {
    "id": 52,
    "nome": "meowth",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 42,
    "cor": "yellow"
  },
  {
    "id": 53,
    "nome": "persian",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 320,
    "cor": "yellow"
  },
  {
    "id": 54,
    "nome": "psyduck",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 196,
    "cor": "yellow"
  },
  {
    "id": 55,
    "nome": "golduck",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 17,
    "peso": 766,
    "cor": "blue"
  },
  {
    "id": 56,
    "nome": "mankey",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 1,
    "altura": 5,
    "peso": 280,
    "cor": "brown"
  },
  {
    "id": 57,
    "nome": "primeape",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 320,
    "cor": "brown"
  },
  {
    "id": 58,
    "nome": "growlithe",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 7,
    "peso": 190,
    "cor": "brown"
  },
  {
    "id": 59,
    "nome": "arcanine",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 19,
    "peso": 1550,
    "cor": "brown"
  },
  {
    "id": 60,
    "nome": "poliwag",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 124,
    "cor": "blue"
  },
  {
    "id": 61,
    "nome": "poliwhirl",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 200,
    "cor": "blue"
  },
  {
    "id": 62,
    "nome": "poliwrath",
    "tipos": [
      "water",
      "fighting"
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 540,
    "cor": "blue"
  },
  {
    "id": 63,
    "nome": "abra",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 1,
    "altura": 9,
    "peso": 195,
    "cor": "brown"
  },
  {
    "id": 64,
    "nome": "kadabra",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 565,
    "cor": "brown"
  },
  {
    "id": 65,
    "nome": "alakazam",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 480,
    "cor": "brown"
  },
  {
    "id": 66,
    "nome": "machop",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 195,
    "cor": "gray"
  },
  {
    "id": 67,
    "nome": "machoke",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 705,
    "cor": "gray"
  },
  {
    "id": 68,
    "nome": "machamp",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 1300,
    "cor": "gray"
  },
  {
    "id": 69,
    "nome": "bellsprout",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 7,
    "peso": 40,
    "cor": "green"
  },
  {
    "id": 70,
    "nome": "weepinbell",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 64,
    "cor": "green"
  },
  {
    "id": 71,
    "nome": "victreebel",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 1,
    "altura": 17,
    "peso": 155,
    "cor": "green"
  },
  {
    "id": 72,
    "nome": "tentacool",
    "tipos": [
      "water",
      "poison"
    ],
    "geracao": 1,
    "altura": 9,
    "peso": 455,
    "cor": "blue"
  },
  {
    "id": 73,
    "nome": "tentacruel",
    "tipos": [
      "water",
      "poison"
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 550,
    "cor": "blue"
  },
  {
    "id": 74,
    "nome": "geodude",
    "tipos": [
      "rock",
      "ground"
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 200,
    "cor": "brown"
  },
  {
    "id": 75,
    "nome": "graveler",
    "tipos": [
      "rock",
      "ground"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 1050,
    "cor": "brown"
  },
  {
    "id": 76,
    "nome": "golem",
    "tipos": [
      "rock",
      "ground"
    ],
    "geracao": 1,
    "altura": 14,
    "peso": 3000,
    "cor": "brown"
  },
  {
    "id": 77,
    "nome": "ponyta",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 300,
    "cor": "yellow"
  },
  {
    "id": 78,
    "nome": "rapidash",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 17,
    "peso": 950,
    "cor": "yellow"
  },
  {
    "id": 79,
    "nome": "slowpoke",
    "tipos": [
      "water",
      "psychic"
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 360,
    "cor": "pink"
  },
  {
    "id": 80,
    "nome": "slowbro",
    "tipos": [
      "water",
      "psychic"
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 785,
    "cor": "pink"
  },
  {
    "id": 81,
    "nome": "magnemite",
    "tipos": [
      "electric",
      "steel"
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 60,
    "cor": "gray"
  },
  {
    "id": 82,
    "nome": "magneton",
    "tipos": [
      "electric",
      "steel"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 600,
    "cor": "gray"
  },
  {
    "id": 83,
    "nome": "farfetchd",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 150,
    "cor": "brown"
  },
  {
    "id": 84,
    "nome": "doduo",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 14,
    "peso": 392,
    "cor": "brown"
  },
  {
    "id": 85,
    "nome": "dodrio",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 1,
    "altura": 18,
    "peso": 852,
    "cor": "brown"
  },
  {
    "id": 86,
    "nome": "seel",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 900,
    "cor": "white"
  },
  {
    "id": 87,
    "nome": "dewgong",
    "tipos": [
      "water",
      "ice"
    ],
    "geracao": 1,
    "altura": 17,
    "peso": 1200,
    "cor": "white"
  },
  {
    "id": 88,
    "nome": "grimer",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 9,
    "peso": 300,
    "cor": "purple"
  },
  {
    "id": 89,
    "nome": "muk",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 300,
    "cor": "purple"
  },
  {
    "id": 90,
    "nome": "shellder",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 40,
    "cor": "purple"
  },
  {
    "id": 91,
    "nome": "cloyster",
    "tipos": [
      "water",
      "ice"
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 1325,
    "cor": "purple"
  },
  {
    "id": 92,
    "nome": "gastly",
    "tipos": [
      "ghost",
      "poison"
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 1,
    "cor": "purple"
  },
  {
    "id": 93,
    "nome": "haunter",
    "tipos": [
      "ghost",
      "poison"
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 1,
    "cor": "purple"
  },
  {
    "id": 94,
    "nome": "gengar",
    "tipos": [
      "ghost",
      "poison"
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 405,
    "cor": "purple"
  },
  {
    "id": 95,
    "nome": "onix",
    "tipos": [
      "rock",
      "ground"
    ],
    "geracao": 1,
    "altura": 88,
    "peso": 2100,
    "cor": "gray"
  },
  {
    "id": 96,
    "nome": "drowzee",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 324,
    "cor": "yellow"
  },
  {
    "id": 97,
    "nome": "hypno",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 756,
    "cor": "yellow"
  },
  {
    "id": 98,
    "nome": "krabby",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 65,
    "cor": "red"
  },
  {
    "id": 99,
    "nome": "kingler",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 600,
    "cor": "red"
  },
  {
    "id": 100,
    "nome": "voltorb",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 1,
    "altura": 5,
    "peso": 104,
    "cor": "red"
  },
  {
    "id": 101,
    "nome": "electrode",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 666,
    "cor": "red"
  },
  {
    "id": 102,
    "nome": "exeggcute",
    "tipos": [
      "grass",
      "psychic"
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 25,
    "cor": "pink"
  },
  {
    "id": 103,
    "nome": "exeggutor",
    "tipos": [
      "grass",
      "psychic"
    ],
    "geracao": 1,
    "altura": 20,
    "peso": 1200,
    "cor": "yellow"
  },
  {
    "id": 104,
    "nome": "cubone",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 65,
    "cor": "brown"
  },
  {
    "id": 105,
    "nome": "marowak",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 450,
    "cor": "brown"
  },
  {
    "id": 106,
    "nome": "hitmonlee",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 498,
    "cor": "brown"
  },
  {
    "id": 107,
    "nome": "hitmonchan",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 1,
    "altura": 14,
    "peso": 502,
    "cor": "brown"
  },
  {
    "id": 108,
    "nome": "lickitung",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 655,
    "cor": "pink"
  },
  {
    "id": 109,
    "nome": "koffing",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 10,
    "cor": "purple"
  },
  {
    "id": 110,
    "nome": "weezing",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 95,
    "cor": "purple"
  },
  {
    "id": 111,
    "nome": "rhyhorn",
    "tipos": [
      "ground",
      "rock"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 1150,
    "cor": "gray"
  },
  {
    "id": 112,
    "nome": "rhydon",
    "tipos": [
      "ground",
      "rock"
    ],
    "geracao": 1,
    "altura": 19,
    "peso": 1200,
    "cor": "gray"
  },
  {
    "id": 113,
    "nome": "chansey",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 346,
    "cor": "pink"
  },
  {
    "id": 114,
    "nome": "tangela",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 350,
    "cor": "blue"
  },
  {
    "id": 115,
    "nome": "kangaskhan",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 22,
    "peso": 800,
    "cor": "brown"
  },
  {
    "id": 116,
    "nome": "horsea",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 80,
    "cor": "blue"
  },
  {
    "id": 117,
    "nome": "seadra",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 12,
    "peso": 250,
    "cor": "blue"
  },
  {
    "id": 118,
    "nome": "goldeen",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 6,
    "peso": 150,
    "cor": "red"
  },
  {
    "id": 119,
    "nome": "seaking",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 390,
    "cor": "red"
  },
  {
    "id": 120,
    "nome": "staryu",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 345,
    "cor": "brown"
  },
  {
    "id": 121,
    "nome": "starmie",
    "tipos": [
      "water",
      "psychic"
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 800,
    "cor": "purple"
  },
  {
    "id": 122,
    "nome": "mr-mime",
    "tipos": [
      "psychic",
      "fairy"
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 545,
    "cor": "pink"
  },
  {
    "id": 123,
    "nome": "scyther",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 560,
    "cor": "green"
  },
  {
    "id": 124,
    "nome": "jynx",
    "tipos": [
      "ice",
      "psychic"
    ],
    "geracao": 1,
    "altura": 14,
    "peso": 406,
    "cor": "red"
  },
  {
    "id": 125,
    "nome": "electabuzz",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 1,
    "altura": 11,
    "peso": 300,
    "cor": "yellow"
  },
  {
    "id": 126,
    "nome": "magmar",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 445,
    "cor": "red"
  },
  {
    "id": 127,
    "nome": "pinsir",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 1,
    "altura": 15,
    "peso": 550,
    "cor": "brown"
  },
  {
    "id": 128,
    "nome": "tauros",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 14,
    "peso": 884,
    "cor": "brown"
  },
  {
    "id": 129,
    "nome": "magikarp",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 9,
    "peso": 100,
    "cor": "red"
  },
  {
    "id": 130,
    "nome": "gyarados",
    "tipos": [
      "water",
      "flying"
    ],
    "geracao": 1,
    "altura": 65,
    "peso": 2350,
    "cor": "blue"
  },
  {
    "id": 131,
    "nome": "lapras",
    "tipos": [
      "water",
      "ice"
    ],
    "geracao": 1,
    "altura": 25,
    "peso": 2200,
    "cor": "blue"
  },
  {
    "id": 132,
    "nome": "ditto",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 40,
    "cor": "purple"
  },
  {
    "id": 133,
    "nome": "eevee",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 3,
    "peso": 65,
    "cor": "brown"
  },
  {
    "id": 134,
    "nome": "vaporeon",
    "tipos": [
      "water",
      null
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 290,
    "cor": "blue"
  },
  {
    "id": 135,
    "nome": "jolteon",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 245,
    "cor": "yellow"
  },
  {
    "id": 136,
    "nome": "flareon",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 1,
    "altura": 9,
    "peso": 250,
    "cor": "red"
  },
  {
    "id": 137,
    "nome": "porygon",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 8,
    "peso": 365,
    "cor": "pink"
  },
  {
    "id": 138,
    "nome": "omanyte",
    "tipos": [
      "rock",
      "water"
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 75,
    "cor": "blue"
  },
  {
    "id": 139,
    "nome": "omastar",
    "tipos": [
      "rock",
      "water"
    ],
    "geracao": 1,
    "altura": 10,
    "peso": 350,
    "cor": "blue"
  },
  {
    "id": 140,
    "nome": "kabuto",
    "tipos": [
      "rock",
      "water"
    ],
    "geracao": 1,
    "altura": 5,
    "peso": 115,
    "cor": "brown"
  },
  {
    "id": 141,
    "nome": "kabutops",
    "tipos": [
      "rock",
      "water"
    ],
    "geracao": 1,
    "altura": 13,
    "peso": 405,
    "cor": "brown"
  },
  {
    "id": 142,
    "nome": "aerodactyl",
    "tipos": [
      "rock",
      "flying"
    ],
    "geracao": 1,
    "altura": 18,
    "peso": 590,
    "cor": "purple"
  },
  {
    "id": 143,
    "nome": "snorlax",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 1,
    "altura": 21,
    "peso": 4600,
    "cor": "black"
  },
  {
    "id": 144,
    "nome": "articuno",
    "tipos": [
      "ice",
      "flying"
    ],
    "geracao": 1,
    "altura": 17,
    "peso": 554,
    "cor": "blue"
  },
  {
    "id": 145,
    "nome": "zapdos",
    "tipos": [
      "electric",
      "flying"
    ],
    "geracao": 1,
    "altura": 16,
    "peso": 526,
    "cor": "yellow"
  },
  {
    "id": 146,
    "nome": "moltres",
    "tipos": [
      "fire",
      "flying"
    ],
    "geracao": 1,
    "altura": 20,
    "peso": 600,
    "cor": "yellow"
  },
  {
    "id": 147,
    "nome": "dratini",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 1,
    "altura": 18,
    "peso": 33,
    "cor": "blue"
  },
  {
    "id": 148,
    "nome": "dragonair",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 1,
    "altura": 40,
    "peso": 165,
    "cor": "blue"
  },
  {
    "id": 149,
    "nome": "dragonite",
    "tipos": [
      "dragon",
      "flying"
    ],
    "geracao": 1,
    "altura": 22,
    "peso": 2100,
    "cor": "brown"
  },
  {
    "id": 150,
    "nome": "mewtwo",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 1,
    "altura": 20,
    "peso": 1220,
    "cor": "purple"
  },
  {
    "id": 151,
    "nome": "mew",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 1,
    "altura": 4,
    "peso": 40,
    "cor": "pink"
  },
  {
    "id": 152,
    "nome": "chikorita",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 2,
    "altura": 9,
    "peso": 64,
    "cor": "green"
  },
  {
    "id": 153,
    "nome": "bayleef",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 158,
    "cor": "green"
  },
  {
    "id": 154,
    "nome": "meganium",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 2,
    "altura": 18,
    "peso": 1005,
    "cor": "green"
  },
  {
    "id": 155,
    "nome": "cyndaquil",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 2,
    "altura": 5,
    "peso": 79,
    "cor": "yellow"
  },
  {
    "id": 156,
    "nome": "quilava",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 2,
    "altura": 9,
    "peso": 190,
    "cor": "yellow"
  },
  {
    "id": 157,
    "nome": "typhlosion",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 2,
    "altura": 17,
    "peso": 795,
    "cor": "yellow"
  },
  {
    "id": 158,
    "nome": "totodile",
    "tipos": [
      "water",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 95,
    "cor": "blue"
  },
  {
    "id": 159,
    "nome": "croconaw",
    "tipos": [
      "water",
      null
    ],
    "geracao": 2,
    "altura": 11,
    "peso": 250,
    "cor": "blue"
  },
  {
    "id": 160,
    "nome": "feraligatr",
    "tipos": [
      "water",
      null
    ],
    "geracao": 2,
    "altura": 23,
    "peso": 888,
    "cor": "blue"
  },
  {
    "id": 161,
    "nome": "sentret",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 8,
    "peso": 60,
    "cor": "brown"
  },
  {
    "id": 162,
    "nome": "furret",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 18,
    "peso": 325,
    "cor": "brown"
  },
  {
    "id": 163,
    "nome": "hoothoot",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 2,
    "altura": 7,
    "peso": 212,
    "cor": "brown"
  },
  {
    "id": 164,
    "nome": "noctowl",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 2,
    "altura": 16,
    "peso": 408,
    "cor": "brown"
  },
  {
    "id": 165,
    "nome": "ledyba",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 2,
    "altura": 10,
    "peso": 108,
    "cor": "red"
  },
  {
    "id": 166,
    "nome": "ledian",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 2,
    "altura": 14,
    "peso": 356,
    "cor": "red"
  },
  {
    "id": 167,
    "nome": "spinarak",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 2,
    "altura": 5,
    "peso": 85,
    "cor": "green"
  },
  {
    "id": 168,
    "nome": "ariados",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 2,
    "altura": 11,
    "peso": 335,
    "cor": "red"
  },
  {
    "id": 169,
    "nome": "crobat",
    "tipos": [
      "poison",
      "flying"
    ],
    "geracao": 2,
    "altura": 18,
    "peso": 750,
    "cor": "purple"
  },
  {
    "id": 170,
    "nome": "chinchou",
    "tipos": [
      "water",
      "electric"
    ],
    "geracao": 2,
    "altura": 5,
    "peso": 120,
    "cor": "blue"
  },
  {
    "id": 171,
    "nome": "lanturn",
    "tipos": [
      "water",
      "electric"
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 225,
    "cor": "blue"
  },
  {
    "id": 172,
    "nome": "pichu",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 2,
    "altura": 3,
    "peso": 20,
    "cor": "yellow"
  },
  {
    "id": 173,
    "nome": "cleffa",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 2,
    "altura": 3,
    "peso": 30,
    "cor": "pink"
  },
  {
    "id": 174,
    "nome": "igglybuff",
    "tipos": [
      "normal",
      "fairy"
    ],
    "geracao": 2,
    "altura": 3,
    "peso": 10,
    "cor": "pink"
  },
  {
    "id": 175,
    "nome": "togepi",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 2,
    "altura": 3,
    "peso": 15,
    "cor": "white"
  },
  {
    "id": 176,
    "nome": "togetic",
    "tipos": [
      "fairy",
      "flying"
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 32,
    "cor": "white"
  },
  {
    "id": 177,
    "nome": "natu",
    "tipos": [
      "psychic",
      "flying"
    ],
    "geracao": 2,
    "altura": 2,
    "peso": 20,
    "cor": "green"
  },
  {
    "id": 178,
    "nome": "xatu",
    "tipos": [
      "psychic",
      "flying"
    ],
    "geracao": 2,
    "altura": 15,
    "peso": 150,
    "cor": "green"
  },
  {
    "id": 179,
    "nome": "mareep",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 78,
    "cor": "white"
  },
  {
    "id": 180,
    "nome": "flaaffy",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 2,
    "altura": 8,
    "peso": 133,
    "cor": "pink"
  },
  {
    "id": 181,
    "nome": "ampharos",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 2,
    "altura": 14,
    "peso": 615,
    "cor": "yellow"
  },
  {
    "id": 182,
    "nome": "bellossom",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 2,
    "altura": 4,
    "peso": 58,
    "cor": "green"
  },
  {
    "id": 183,
    "nome": "marill",
    "tipos": [
      "water",
      "fairy"
    ],
    "geracao": 2,
    "altura": 4,
    "peso": 85,
    "cor": "blue"
  },
  {
    "id": 184,
    "nome": "azumarill",
    "tipos": [
      "water",
      "fairy"
    ],
    "geracao": 2,
    "altura": 8,
    "peso": 285,
    "cor": "blue"
  },
  {
    "id": 185,
    "nome": "sudowoodo",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 380,
    "cor": "brown"
  },
  {
    "id": 186,
    "nome": "politoed",
    "tipos": [
      "water",
      null
    ],
    "geracao": 2,
    "altura": 11,
    "peso": 339,
    "cor": "green"
  },
  {
    "id": 187,
    "nome": "hoppip",
    "tipos": [
      "grass",
      "flying"
    ],
    "geracao": 2,
    "altura": 4,
    "peso": 5,
    "cor": "pink"
  },
  {
    "id": 188,
    "nome": "skiploom",
    "tipos": [
      "grass",
      "flying"
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 10,
    "cor": "green"
  },
  {
    "id": 189,
    "nome": "jumpluff",
    "tipos": [
      "grass",
      "flying"
    ],
    "geracao": 2,
    "altura": 8,
    "peso": 30,
    "cor": "blue"
  },
  {
    "id": 190,
    "nome": "aipom",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 8,
    "peso": 115,
    "cor": "purple"
  },
  {
    "id": 191,
    "nome": "sunkern",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 2,
    "altura": 3,
    "peso": 18,
    "cor": "yellow"
  },
  {
    "id": 192,
    "nome": "sunflora",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 2,
    "altura": 8,
    "peso": 85,
    "cor": "yellow"
  },
  {
    "id": 193,
    "nome": "yanma",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 380,
    "cor": "red"
  },
  {
    "id": 194,
    "nome": "wooper",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 2,
    "altura": 4,
    "peso": 85,
    "cor": "blue"
  },
  {
    "id": 195,
    "nome": "quagsire",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 2,
    "altura": 14,
    "peso": 750,
    "cor": "blue"
  },
  {
    "id": 196,
    "nome": "espeon",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 2,
    "altura": 9,
    "peso": 265,
    "cor": "purple"
  },
  {
    "id": 197,
    "nome": "umbreon",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 2,
    "altura": 10,
    "peso": 270,
    "cor": "black"
  },
  {
    "id": 198,
    "nome": "murkrow",
    "tipos": [
      "dark",
      "flying"
    ],
    "geracao": 2,
    "altura": 5,
    "peso": 21,
    "cor": "black"
  },
  {
    "id": 199,
    "nome": "slowking",
    "tipos": [
      "water",
      "psychic"
    ],
    "geracao": 2,
    "altura": 20,
    "peso": 795,
    "cor": "pink"
  },
  {
    "id": 200,
    "nome": "misdreavus",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 2,
    "altura": 7,
    "peso": 10,
    "cor": "gray"
  },
  {
    "id": 201,
    "nome": "unown",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 2,
    "altura": 5,
    "peso": 50,
    "cor": "black"
  },
  {
    "id": 202,
    "nome": "wobbuffet",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 2,
    "altura": 13,
    "peso": 285,
    "cor": "blue"
  },
  {
    "id": 203,
    "nome": "girafarig",
    "tipos": [
      "normal",
      "psychic"
    ],
    "geracao": 2,
    "altura": 15,
    "peso": 415,
    "cor": "yellow"
  },
  {
    "id": 204,
    "nome": "pineco",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 72,
    "cor": "gray"
  },
  {
    "id": 205,
    "nome": "forretress",
    "tipos": [
      "bug",
      "steel"
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 1258,
    "cor": "purple"
  },
  {
    "id": 206,
    "nome": "dunsparce",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 15,
    "peso": 140,
    "cor": "yellow"
  },
  {
    "id": 207,
    "nome": "gligar",
    "tipos": [
      "ground",
      "flying"
    ],
    "geracao": 2,
    "altura": 11,
    "peso": 648,
    "cor": "purple"
  },
  {
    "id": 208,
    "nome": "steelix",
    "tipos": [
      "steel",
      "ground"
    ],
    "geracao": 2,
    "altura": 92,
    "peso": 4000,
    "cor": "gray"
  },
  {
    "id": 209,
    "nome": "snubbull",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 78,
    "cor": "pink"
  },
  {
    "id": 210,
    "nome": "granbull",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 2,
    "altura": 14,
    "peso": 487,
    "cor": "purple"
  },
  {
    "id": 211,
    "nome": "qwilfish",
    "tipos": [
      "water",
      "poison"
    ],
    "geracao": 2,
    "altura": 5,
    "peso": 39,
    "cor": "gray"
  },
  {
    "id": 212,
    "nome": "scizor",
    "tipos": [
      "bug",
      "steel"
    ],
    "geracao": 2,
    "altura": 18,
    "peso": 1180,
    "cor": "red"
  },
  {
    "id": 213,
    "nome": "shuckle",
    "tipos": [
      "bug",
      "rock"
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 205,
    "cor": "yellow"
  },
  {
    "id": 214,
    "nome": "heracross",
    "tipos": [
      "bug",
      "fighting"
    ],
    "geracao": 2,
    "altura": 15,
    "peso": 540,
    "cor": "blue"
  },
  {
    "id": 215,
    "nome": "sneasel",
    "tipos": [
      "dark",
      "ice"
    ],
    "geracao": 2,
    "altura": 9,
    "peso": 280,
    "cor": "black"
  },
  {
    "id": 216,
    "nome": "teddiursa",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 88,
    "cor": "brown"
  },
  {
    "id": 217,
    "nome": "ursaring",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 18,
    "peso": 1258,
    "cor": "brown"
  },
  {
    "id": 218,
    "nome": "slugma",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 2,
    "altura": 7,
    "peso": 350,
    "cor": "red"
  },
  {
    "id": 219,
    "nome": "magcargo",
    "tipos": [
      "fire",
      "rock"
    ],
    "geracao": 2,
    "altura": 8,
    "peso": 550,
    "cor": "red"
  },
  {
    "id": 220,
    "nome": "swinub",
    "tipos": [
      "ice",
      "ground"
    ],
    "geracao": 2,
    "altura": 4,
    "peso": 65,
    "cor": "brown"
  },
  {
    "id": 221,
    "nome": "piloswine",
    "tipos": [
      "ice",
      "ground"
    ],
    "geracao": 2,
    "altura": 11,
    "peso": 558,
    "cor": "brown"
  },
  {
    "id": 222,
    "nome": "corsola",
    "tipos": [
      "water",
      "rock"
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 50,
    "cor": "pink"
  },
  {
    "id": 223,
    "nome": "remoraid",
    "tipos": [
      "water",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 120,
    "cor": "gray"
  },
  {
    "id": 224,
    "nome": "octillery",
    "tipos": [
      "water",
      null
    ],
    "geracao": 2,
    "altura": 9,
    "peso": 285,
    "cor": "red"
  },
  {
    "id": 225,
    "nome": "delibird",
    "tipos": [
      "ice",
      "flying"
    ],
    "geracao": 2,
    "altura": 9,
    "peso": 160,
    "cor": "red"
  },
  {
    "id": 226,
    "nome": "mantine",
    "tipos": [
      "water",
      "flying"
    ],
    "geracao": 2,
    "altura": 21,
    "peso": 2200,
    "cor": "purple"
  },
  {
    "id": 227,
    "nome": "skarmory",
    "tipos": [
      "steel",
      "flying"
    ],
    "geracao": 2,
    "altura": 17,
    "peso": 505,
    "cor": "gray"
  },
  {
    "id": 228,
    "nome": "houndour",
    "tipos": [
      "dark",
      "fire"
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 108,
    "cor": "black"
  },
  {
    "id": 229,
    "nome": "houndoom",
    "tipos": [
      "dark",
      "fire"
    ],
    "geracao": 2,
    "altura": 14,
    "peso": 350,
    "cor": "black"
  },
  {
    "id": 230,
    "nome": "kingdra",
    "tipos": [
      "water",
      "dragon"
    ],
    "geracao": 2,
    "altura": 18,
    "peso": 1520,
    "cor": "blue"
  },
  {
    "id": 231,
    "nome": "phanpy",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 2,
    "altura": 5,
    "peso": 335,
    "cor": "blue"
  },
  {
    "id": 232,
    "nome": "donphan",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 2,
    "altura": 11,
    "peso": 1200,
    "cor": "gray"
  },
  {
    "id": 233,
    "nome": "porygon2",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 325,
    "cor": "red"
  },
  {
    "id": 234,
    "nome": "stantler",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 14,
    "peso": 712,
    "cor": "brown"
  },
  {
    "id": 235,
    "nome": "smeargle",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 580,
    "cor": "white"
  },
  {
    "id": 236,
    "nome": "tyrogue",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 2,
    "altura": 7,
    "peso": 210,
    "cor": "purple"
  },
  {
    "id": 237,
    "nome": "hitmontop",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 2,
    "altura": 14,
    "peso": 480,
    "cor": "brown"
  },
  {
    "id": 238,
    "nome": "smoochum",
    "tipos": [
      "ice",
      "psychic"
    ],
    "geracao": 2,
    "altura": 4,
    "peso": 60,
    "cor": "pink"
  },
  {
    "id": 239,
    "nome": "elekid",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 235,
    "cor": "yellow"
  },
  {
    "id": 240,
    "nome": "magby",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 2,
    "altura": 7,
    "peso": 214,
    "cor": "red"
  },
  {
    "id": 241,
    "nome": "miltank",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 755,
    "cor": "pink"
  },
  {
    "id": 242,
    "nome": "blissey",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 2,
    "altura": 15,
    "peso": 468,
    "cor": "pink"
  },
  {
    "id": 243,
    "nome": "raikou",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 2,
    "altura": 19,
    "peso": 1780,
    "cor": "yellow"
  },
  {
    "id": 244,
    "nome": "entei",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 2,
    "altura": 21,
    "peso": 1980,
    "cor": "brown"
  },
  {
    "id": 245,
    "nome": "suicune",
    "tipos": [
      "water",
      null
    ],
    "geracao": 2,
    "altura": 20,
    "peso": 1870,
    "cor": "blue"
  },
  {
    "id": 246,
    "nome": "larvitar",
    "tipos": [
      "rock",
      "ground"
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 720,
    "cor": "green"
  },
  {
    "id": 247,
    "nome": "pupitar",
    "tipos": [
      "rock",
      "ground"
    ],
    "geracao": 2,
    "altura": 12,
    "peso": 1520,
    "cor": "gray"
  },
  {
    "id": 248,
    "nome": "tyranitar",
    "tipos": [
      "rock",
      "dark"
    ],
    "geracao": 2,
    "altura": 20,
    "peso": 2020,
    "cor": "green"
  },
  {
    "id": 249,
    "nome": "lugia",
    "tipos": [
      "psychic",
      "flying"
    ],
    "geracao": 2,
    "altura": 52,
    "peso": 2160,
    "cor": "white"
  },
  {
    "id": 250,
    "nome": "ho-oh",
    "tipos": [
      "fire",
      "flying"
    ],
    "geracao": 2,
    "altura": 38,
    "peso": 1990,
    "cor": "red"
  },
  {
    "id": 251,
    "nome": "celebi",
    "tipos": [
      "psychic",
      "grass"
    ],
    "geracao": 2,
    "altura": 6,
    "peso": 50,
    "cor": "green"
  },
  {
    "id": 252,
    "nome": "treecko",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 50,
    "cor": "green"
  },
  {
    "id": 253,
    "nome": "grovyle",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 3,
    "altura": 9,
    "peso": 216,
    "cor": "green"
  },
  {
    "id": 254,
    "nome": "sceptile",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 3,
    "altura": 17,
    "peso": 522,
    "cor": "green"
  },
  {
    "id": 255,
    "nome": "torchic",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 25,
    "cor": "red"
  },
  {
    "id": 256,
    "nome": "combusken",
    "tipos": [
      "fire",
      "fighting"
    ],
    "geracao": 3,
    "altura": 9,
    "peso": 195,
    "cor": "red"
  },
  {
    "id": 257,
    "nome": "blaziken",
    "tipos": [
      "fire",
      "fighting"
    ],
    "geracao": 3,
    "altura": 19,
    "peso": 520,
    "cor": "red"
  },
  {
    "id": 258,
    "nome": "mudkip",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 76,
    "cor": "blue"
  },
  {
    "id": 259,
    "nome": "marshtomp",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 280,
    "cor": "blue"
  },
  {
    "id": 260,
    "nome": "swampert",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 819,
    "cor": "blue"
  },
  {
    "id": 261,
    "nome": "poochyena",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 136,
    "cor": "gray"
  },
  {
    "id": 262,
    "nome": "mightyena",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 370,
    "cor": "gray"
  },
  {
    "id": 263,
    "nome": "zigzagoon",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 175,
    "cor": "brown"
  },
  {
    "id": 264,
    "nome": "linoone",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 325,
    "cor": "white"
  },
  {
    "id": 265,
    "nome": "wurmple",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 3,
    "altura": 3,
    "peso": 36,
    "cor": "red"
  },
  {
    "id": 266,
    "nome": "silcoon",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 100,
    "cor": "white"
  },
  {
    "id": 267,
    "nome": "beautifly",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 284,
    "cor": "yellow"
  },
  {
    "id": 268,
    "nome": "cascoon",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 115,
    "cor": "purple"
  },
  {
    "id": 269,
    "nome": "dustox",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 3,
    "altura": 12,
    "peso": 316,
    "cor": "green"
  },
  {
    "id": 270,
    "nome": "lotad",
    "tipos": [
      "water",
      "grass"
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 26,
    "cor": "green"
  },
  {
    "id": 271,
    "nome": "lombre",
    "tipos": [
      "water",
      "grass"
    ],
    "geracao": 3,
    "altura": 12,
    "peso": 325,
    "cor": "green"
  },
  {
    "id": 272,
    "nome": "ludicolo",
    "tipos": [
      "water",
      "grass"
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 550,
    "cor": "green"
  },
  {
    "id": 273,
    "nome": "seedot",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 40,
    "cor": "brown"
  },
  {
    "id": 274,
    "nome": "nuzleaf",
    "tipos": [
      "grass",
      "dark"
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 280,
    "cor": "brown"
  },
  {
    "id": 275,
    "nome": "shiftry",
    "tipos": [
      "grass",
      "dark"
    ],
    "geracao": 3,
    "altura": 13,
    "peso": 596,
    "cor": "brown"
  },
  {
    "id": 276,
    "nome": "taillow",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 3,
    "altura": 3,
    "peso": 23,
    "cor": "blue"
  },
  {
    "id": 277,
    "nome": "swellow",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 198,
    "cor": "blue"
  },
  {
    "id": 278,
    "nome": "wingull",
    "tipos": [
      "water",
      "flying"
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 95,
    "cor": "white"
  },
  {
    "id": 279,
    "nome": "pelipper",
    "tipos": [
      "water",
      "flying"
    ],
    "geracao": 3,
    "altura": 12,
    "peso": 280,
    "cor": "yellow"
  },
  {
    "id": 280,
    "nome": "ralts",
    "tipos": [
      "psychic",
      "fairy"
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 66,
    "cor": "white"
  },
  {
    "id": 281,
    "nome": "kirlia",
    "tipos": [
      "psychic",
      "fairy"
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 202,
    "cor": "white"
  },
  {
    "id": 282,
    "nome": "gardevoir",
    "tipos": [
      "psychic",
      "fairy"
    ],
    "geracao": 3,
    "altura": 16,
    "peso": 484,
    "cor": "white"
  },
  {
    "id": 283,
    "nome": "surskit",
    "tipos": [
      "bug",
      "water"
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 17,
    "cor": "blue"
  },
  {
    "id": 284,
    "nome": "masquerain",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 36,
    "cor": "blue"
  },
  {
    "id": 285,
    "nome": "shroomish",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 45,
    "cor": "brown"
  },
  {
    "id": 286,
    "nome": "breloom",
    "tipos": [
      "grass",
      "fighting"
    ],
    "geracao": 3,
    "altura": 12,
    "peso": 392,
    "cor": "green"
  },
  {
    "id": 287,
    "nome": "slakoth",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 240,
    "cor": "brown"
  },
  {
    "id": 288,
    "nome": "vigoroth",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 14,
    "peso": 465,
    "cor": "white"
  },
  {
    "id": 289,
    "nome": "slaking",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 20,
    "peso": 1305,
    "cor": "brown"
  },
  {
    "id": 290,
    "nome": "nincada",
    "tipos": [
      "bug",
      "ground"
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 55,
    "cor": "gray"
  },
  {
    "id": 291,
    "nome": "ninjask",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 120,
    "cor": "yellow"
  },
  {
    "id": 292,
    "nome": "shedinja",
    "tipos": [
      "bug",
      "ghost"
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 12,
    "cor": "brown"
  },
  {
    "id": 293,
    "nome": "whismur",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 163,
    "cor": "pink"
  },
  {
    "id": 294,
    "nome": "loudred",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 405,
    "cor": "blue"
  },
  {
    "id": 295,
    "nome": "exploud",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 840,
    "cor": "blue"
  },
  {
    "id": 296,
    "nome": "makuhita",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 864,
    "cor": "yellow"
  },
  {
    "id": 297,
    "nome": "hariyama",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 3,
    "altura": 23,
    "peso": 2538,
    "cor": "brown"
  },
  {
    "id": 298,
    "nome": "azurill",
    "tipos": [
      "normal",
      "fairy"
    ],
    "geracao": 3,
    "altura": 2,
    "peso": 20,
    "cor": "blue"
  },
  {
    "id": 299,
    "nome": "nosepass",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 970,
    "cor": "gray"
  },
  {
    "id": 300,
    "nome": "skitty",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 110,
    "cor": "pink"
  },
  {
    "id": 301,
    "nome": "delcatty",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 326,
    "cor": "purple"
  },
  {
    "id": 302,
    "nome": "sableye",
    "tipos": [
      "dark",
      "ghost"
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 110,
    "cor": "purple"
  },
  {
    "id": 303,
    "nome": "mawile",
    "tipos": [
      "steel",
      "fairy"
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 115,
    "cor": "black"
  },
  {
    "id": 304,
    "nome": "aron",
    "tipos": [
      "steel",
      "rock"
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 600,
    "cor": "gray"
  },
  {
    "id": 305,
    "nome": "lairon",
    "tipos": [
      "steel",
      "rock"
    ],
    "geracao": 3,
    "altura": 9,
    "peso": 1200,
    "cor": "gray"
  },
  {
    "id": 306,
    "nome": "aggron",
    "tipos": [
      "steel",
      "rock"
    ],
    "geracao": 3,
    "altura": 21,
    "peso": 3600,
    "cor": "gray"
  },
  {
    "id": 307,
    "nome": "meditite",
    "tipos": [
      "fighting",
      "psychic"
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 112,
    "cor": "blue"
  },
  {
    "id": 308,
    "nome": "medicham",
    "tipos": [
      "fighting",
      "psychic"
    ],
    "geracao": 3,
    "altura": 13,
    "peso": 315,
    "cor": "red"
  },
  {
    "id": 309,
    "nome": "electrike",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 152,
    "cor": "green"
  },
  {
    "id": 310,
    "nome": "manectric",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 402,
    "cor": "yellow"
  },
  {
    "id": 311,
    "nome": "plusle",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 42,
    "cor": "yellow"
  },
  {
    "id": 312,
    "nome": "minun",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 42,
    "cor": "yellow"
  },
  {
    "id": 313,
    "nome": "volbeat",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 177,
    "cor": "gray"
  },
  {
    "id": 314,
    "nome": "illumise",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 177,
    "cor": "purple"
  },
  {
    "id": 315,
    "nome": "roselia",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 3,
    "altura": 3,
    "peso": 20,
    "cor": "green"
  },
  {
    "id": 316,
    "nome": "gulpin",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 103,
    "cor": "green"
  },
  {
    "id": 317,
    "nome": "swalot",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 3,
    "altura": 17,
    "peso": 800,
    "cor": "purple"
  },
  {
    "id": 318,
    "nome": "carvanha",
    "tipos": [
      "water",
      "dark"
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 208,
    "cor": "red"
  },
  {
    "id": 319,
    "nome": "sharpedo",
    "tipos": [
      "water",
      "dark"
    ],
    "geracao": 3,
    "altura": 18,
    "peso": 888,
    "cor": "blue"
  },
  {
    "id": 320,
    "nome": "wailmer",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 20,
    "peso": 1300,
    "cor": "blue"
  },
  {
    "id": 321,
    "nome": "wailord",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 145,
    "peso": 3980,
    "cor": "blue"
  },
  {
    "id": 322,
    "nome": "numel",
    "tipos": [
      "fire",
      "ground"
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 240,
    "cor": "yellow"
  },
  {
    "id": 323,
    "nome": "camerupt",
    "tipos": [
      "fire",
      "ground"
    ],
    "geracao": 3,
    "altura": 19,
    "peso": 2200,
    "cor": "red"
  },
  {
    "id": 324,
    "nome": "torkoal",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 804,
    "cor": "brown"
  },
  {
    "id": 325,
    "nome": "spoink",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 306,
    "cor": "black"
  },
  {
    "id": 326,
    "nome": "grumpig",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 3,
    "altura": 9,
    "peso": 715,
    "cor": "purple"
  },
  {
    "id": 327,
    "nome": "spinda",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 50,
    "cor": "brown"
  },
  {
    "id": 328,
    "nome": "trapinch",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 150,
    "cor": "brown"
  },
  {
    "id": 329,
    "nome": "vibrava",
    "tipos": [
      "ground",
      "dragon"
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 153,
    "cor": "green"
  },
  {
    "id": 330,
    "nome": "flygon",
    "tipos": [
      "ground",
      "dragon"
    ],
    "geracao": 3,
    "altura": 20,
    "peso": 820,
    "cor": "green"
  },
  {
    "id": 331,
    "nome": "cacnea",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 513,
    "cor": "green"
  },
  {
    "id": 332,
    "nome": "cacturne",
    "tipos": [
      "grass",
      "dark"
    ],
    "geracao": 3,
    "altura": 13,
    "peso": 774,
    "cor": "green"
  },
  {
    "id": 333,
    "nome": "swablu",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 12,
    "cor": "blue"
  },
  {
    "id": 334,
    "nome": "altaria",
    "tipos": [
      "dragon",
      "flying"
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 206,
    "cor": "blue"
  },
  {
    "id": 335,
    "nome": "zangoose",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 13,
    "peso": 403,
    "cor": "white"
  },
  {
    "id": 336,
    "nome": "seviper",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 3,
    "altura": 27,
    "peso": 525,
    "cor": "black"
  },
  {
    "id": 337,
    "nome": "lunatone",
    "tipos": [
      "rock",
      "psychic"
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 1680,
    "cor": "yellow"
  },
  {
    "id": 338,
    "nome": "solrock",
    "tipos": [
      "rock",
      "psychic"
    ],
    "geracao": 3,
    "altura": 12,
    "peso": 1540,
    "cor": "red"
  },
  {
    "id": 339,
    "nome": "barboach",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 19,
    "cor": "gray"
  },
  {
    "id": 340,
    "nome": "whiscash",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 3,
    "altura": 9,
    "peso": 236,
    "cor": "blue"
  },
  {
    "id": 341,
    "nome": "corphish",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 115,
    "cor": "red"
  },
  {
    "id": 342,
    "nome": "crawdaunt",
    "tipos": [
      "water",
      "dark"
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 328,
    "cor": "red"
  },
  {
    "id": 343,
    "nome": "baltoy",
    "tipos": [
      "ground",
      "psychic"
    ],
    "geracao": 3,
    "altura": 5,
    "peso": 215,
    "cor": "brown"
  },
  {
    "id": 344,
    "nome": "claydol",
    "tipos": [
      "ground",
      "psychic"
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 1080,
    "cor": "black"
  },
  {
    "id": 345,
    "nome": "lileep",
    "tipos": [
      "rock",
      "grass"
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 238,
    "cor": "purple"
  },
  {
    "id": 346,
    "nome": "cradily",
    "tipos": [
      "rock",
      "grass"
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 604,
    "cor": "green"
  },
  {
    "id": 347,
    "nome": "anorith",
    "tipos": [
      "rock",
      "bug"
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 125,
    "cor": "gray"
  },
  {
    "id": 348,
    "nome": "armaldo",
    "tipos": [
      "rock",
      "bug"
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 682,
    "cor": "gray"
  },
  {
    "id": 349,
    "nome": "feebas",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 74,
    "cor": "brown"
  },
  {
    "id": 350,
    "nome": "milotic",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 62,
    "peso": 1620,
    "cor": "pink"
  },
  {
    "id": 351,
    "nome": "castform",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 3,
    "peso": 8,
    "cor": "gray"
  },
  {
    "id": 352,
    "nome": "kecleon",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 220,
    "cor": "green"
  },
  {
    "id": 353,
    "nome": "shuppet",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 23,
    "cor": "black"
  },
  {
    "id": 354,
    "nome": "banette",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 125,
    "cor": "black"
  },
  {
    "id": 355,
    "nome": "duskull",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 150,
    "cor": "black"
  },
  {
    "id": 356,
    "nome": "dusclops",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 3,
    "altura": 16,
    "peso": 306,
    "cor": "black"
  },
  {
    "id": 357,
    "nome": "tropius",
    "tipos": [
      "grass",
      "flying"
    ],
    "geracao": 3,
    "altura": 20,
    "peso": 1000,
    "cor": "green"
  },
  {
    "id": 358,
    "nome": "chimecho",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 10,
    "cor": "blue"
  },
  {
    "id": 359,
    "nome": "absol",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 3,
    "altura": 12,
    "peso": 470,
    "cor": "white"
  },
  {
    "id": 360,
    "nome": "wynaut",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 140,
    "cor": "blue"
  },
  {
    "id": 361,
    "nome": "snorunt",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 3,
    "altura": 7,
    "peso": 168,
    "cor": "gray"
  },
  {
    "id": 362,
    "nome": "glalie",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 2565,
    "cor": "gray"
  },
  {
    "id": 363,
    "nome": "spheal",
    "tipos": [
      "ice",
      "water"
    ],
    "geracao": 3,
    "altura": 8,
    "peso": 395,
    "cor": "blue"
  },
  {
    "id": 364,
    "nome": "sealeo",
    "tipos": [
      "ice",
      "water"
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 876,
    "cor": "blue"
  },
  {
    "id": 365,
    "nome": "walrein",
    "tipos": [
      "ice",
      "water"
    ],
    "geracao": 3,
    "altura": 14,
    "peso": 1506,
    "cor": "blue"
  },
  {
    "id": 366,
    "nome": "clamperl",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 4,
    "peso": 525,
    "cor": "blue"
  },
  {
    "id": 367,
    "nome": "huntail",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 17,
    "peso": 270,
    "cor": "blue"
  },
  {
    "id": 368,
    "nome": "gorebyss",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 18,
    "peso": 226,
    "cor": "pink"
  },
  {
    "id": 369,
    "nome": "relicanth",
    "tipos": [
      "water",
      "rock"
    ],
    "geracao": 3,
    "altura": 10,
    "peso": 234,
    "cor": "gray"
  },
  {
    "id": 370,
    "nome": "luvdisc",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 87,
    "cor": "pink"
  },
  {
    "id": 371,
    "nome": "bagon",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 421,
    "cor": "blue"
  },
  {
    "id": 372,
    "nome": "shelgon",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 3,
    "altura": 11,
    "peso": 1105,
    "cor": "white"
  },
  {
    "id": 373,
    "nome": "salamence",
    "tipos": [
      "dragon",
      "flying"
    ],
    "geracao": 3,
    "altura": 15,
    "peso": 1026,
    "cor": "blue"
  },
  {
    "id": 374,
    "nome": "beldum",
    "tipos": [
      "steel",
      "psychic"
    ],
    "geracao": 3,
    "altura": 6,
    "peso": 952,
    "cor": "blue"
  },
  {
    "id": 375,
    "nome": "metang",
    "tipos": [
      "steel",
      "psychic"
    ],
    "geracao": 3,
    "altura": 12,
    "peso": 2025,
    "cor": "blue"
  },
  {
    "id": 376,
    "nome": "metagross",
    "tipos": [
      "steel",
      "psychic"
    ],
    "geracao": 3,
    "altura": 16,
    "peso": 5500,
    "cor": "blue"
  },
  {
    "id": 377,
    "nome": "regirock",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 3,
    "altura": 17,
    "peso": 2300,
    "cor": "brown"
  },
  {
    "id": 378,
    "nome": "regice",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 3,
    "altura": 18,
    "peso": 1750,
    "cor": "blue"
  },
  {
    "id": 379,
    "nome": "registeel",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 3,
    "altura": 19,
    "peso": 2050,
    "cor": "gray"
  },
  {
    "id": 380,
    "nome": "latias",
    "tipos": [
      "dragon",
      "psychic"
    ],
    "geracao": 3,
    "altura": 14,
    "peso": 400,
    "cor": "red"
  },
  {
    "id": 381,
    "nome": "latios",
    "tipos": [
      "dragon",
      "psychic"
    ],
    "geracao": 3,
    "altura": 20,
    "peso": 600,
    "cor": "blue"
  },
  {
    "id": 382,
    "nome": "kyogre",
    "tipos": [
      "water",
      null
    ],
    "geracao": 3,
    "altura": 45,
    "peso": 3520,
    "cor": "blue"
  },
  {
    "id": 383,
    "nome": "groudon",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 3,
    "altura": 35,
    "peso": 9500,
    "cor": "red"
  },
  {
    "id": 384,
    "nome": "rayquaza",
    "tipos": [
      "dragon",
      "flying"
    ],
    "geracao": 3,
    "altura": 70,
    "peso": 2065,
    "cor": "green"
  },
  {
    "id": 385,
    "nome": "jirachi",
    "tipos": [
      "steel",
      "psychic"
    ],
    "geracao": 3,
    "altura": 3,
    "peso": 11,
    "cor": "yellow"
  },
  {
    "id": 386,
    "nome": "deoxys-normal",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 3,
    "altura": 17,
    "peso": 608,
    "cor": "red"
  },
  {
    "id": 387,
    "nome": "turtwig",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 102,
    "cor": "green"
  },
  {
    "id": 388,
    "nome": "grotle",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 11,
    "peso": 970,
    "cor": "green"
  },
  {
    "id": 389,
    "nome": "torterra",
    "tipos": [
      "grass",
      "ground"
    ],
    "geracao": 4,
    "altura": 22,
    "peso": 3100,
    "cor": "green"
  },
  {
    "id": 390,
    "nome": "chimchar",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 62,
    "cor": "brown"
  },
  {
    "id": 391,
    "nome": "monferno",
    "tipos": [
      "fire",
      "fighting"
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 220,
    "cor": "brown"
  },
  {
    "id": 392,
    "nome": "infernape",
    "tipos": [
      "fire",
      "fighting"
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 550,
    "cor": "brown"
  },
  {
    "id": 393,
    "nome": "piplup",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 52,
    "cor": "blue"
  },
  {
    "id": 394,
    "nome": "prinplup",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 8,
    "peso": 230,
    "cor": "blue"
  },
  {
    "id": 395,
    "nome": "empoleon",
    "tipos": [
      "water",
      "steel"
    ],
    "geracao": 4,
    "altura": 17,
    "peso": 845,
    "cor": "blue"
  },
  {
    "id": 396,
    "nome": "starly",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 20,
    "cor": "brown"
  },
  {
    "id": 397,
    "nome": "staravia",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 4,
    "altura": 6,
    "peso": 155,
    "cor": "brown"
  },
  {
    "id": 398,
    "nome": "staraptor",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 249,
    "cor": "brown"
  },
  {
    "id": 399,
    "nome": "bidoof",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 200,
    "cor": "brown"
  },
  {
    "id": 400,
    "nome": "bibarel",
    "tipos": [
      "normal",
      "water"
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 315,
    "cor": "brown"
  },
  {
    "id": 401,
    "nome": "kricketot",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 22,
    "cor": "red"
  },
  {
    "id": 402,
    "nome": "kricketune",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 255,
    "cor": "red"
  },
  {
    "id": 403,
    "nome": "shinx",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 95,
    "cor": "blue"
  },
  {
    "id": 404,
    "nome": "luxio",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 305,
    "cor": "blue"
  },
  {
    "id": 405,
    "nome": "luxray",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 4,
    "altura": 14,
    "peso": 420,
    "cor": "blue"
  },
  {
    "id": 406,
    "nome": "budew",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 4,
    "altura": 2,
    "peso": 12,
    "cor": "green"
  },
  {
    "id": 407,
    "nome": "roserade",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 145,
    "cor": "green"
  },
  {
    "id": 408,
    "nome": "cranidos",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 315,
    "cor": "blue"
  },
  {
    "id": 409,
    "nome": "rampardos",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 4,
    "altura": 16,
    "peso": 1025,
    "cor": "blue"
  },
  {
    "id": 410,
    "nome": "shieldon",
    "tipos": [
      "rock",
      "steel"
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 570,
    "cor": "gray"
  },
  {
    "id": 411,
    "nome": "bastiodon",
    "tipos": [
      "rock",
      "steel"
    ],
    "geracao": 4,
    "altura": 13,
    "peso": 1495,
    "cor": "gray"
  },
  {
    "id": 412,
    "nome": "burmy",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 4,
    "altura": 2,
    "peso": 34,
    "cor": "green"
  },
  {
    "id": 413,
    "nome": "wormadam-plant",
    "tipos": [
      "bug",
      "grass"
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 65,
    "cor": "green"
  },
  {
    "id": 414,
    "nome": "mothim",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 233,
    "cor": "yellow"
  },
  {
    "id": 415,
    "nome": "combee",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 55,
    "cor": "yellow"
  },
  {
    "id": 416,
    "nome": "vespiquen",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 385,
    "cor": "yellow"
  },
  {
    "id": 417,
    "nome": "pachirisu",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 39,
    "cor": "white"
  },
  {
    "id": 418,
    "nome": "buizel",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 7,
    "peso": 295,
    "cor": "brown"
  },
  {
    "id": 419,
    "nome": "floatzel",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 11,
    "peso": 335,
    "cor": "brown"
  },
  {
    "id": 420,
    "nome": "cherubi",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 33,
    "cor": "pink"
  },
  {
    "id": 421,
    "nome": "cherrim",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 93,
    "cor": "purple"
  },
  {
    "id": 422,
    "nome": "shellos",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 63,
    "cor": "purple"
  },
  {
    "id": 423,
    "nome": "gastrodon",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 299,
    "cor": "purple"
  },
  {
    "id": 424,
    "nome": "ambipom",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 203,
    "cor": "purple"
  },
  {
    "id": 425,
    "nome": "drifloon",
    "tipos": [
      "ghost",
      "flying"
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 12,
    "cor": "purple"
  },
  {
    "id": 426,
    "nome": "drifblim",
    "tipos": [
      "ghost",
      "flying"
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 150,
    "cor": "purple"
  },
  {
    "id": 427,
    "nome": "buneary",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 55,
    "cor": "brown"
  },
  {
    "id": 428,
    "nome": "lopunny",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 333,
    "cor": "brown"
  },
  {
    "id": 429,
    "nome": "mismagius",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 44,
    "cor": "purple"
  },
  {
    "id": 430,
    "nome": "honchkrow",
    "tipos": [
      "dark",
      "flying"
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 273,
    "cor": "black"
  },
  {
    "id": 431,
    "nome": "glameow",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 39,
    "cor": "gray"
  },
  {
    "id": 432,
    "nome": "purugly",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 438,
    "cor": "gray"
  },
  {
    "id": 433,
    "nome": "chingling",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 4,
    "altura": 2,
    "peso": 6,
    "cor": "yellow"
  },
  {
    "id": 434,
    "nome": "stunky",
    "tipos": [
      "poison",
      "dark"
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 192,
    "cor": "purple"
  },
  {
    "id": 435,
    "nome": "skuntank",
    "tipos": [
      "poison",
      "dark"
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 380,
    "cor": "purple"
  },
  {
    "id": 436,
    "nome": "bronzor",
    "tipos": [
      "steel",
      "psychic"
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 605,
    "cor": "green"
  },
  {
    "id": 437,
    "nome": "bronzong",
    "tipos": [
      "steel",
      "psychic"
    ],
    "geracao": 4,
    "altura": 13,
    "peso": 1870,
    "cor": "green"
  },
  {
    "id": 438,
    "nome": "bonsly",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 150,
    "cor": "brown"
  },
  {
    "id": 439,
    "nome": "mime-jr",
    "tipos": [
      "psychic",
      "fairy"
    ],
    "geracao": 4,
    "altura": 6,
    "peso": 130,
    "cor": "pink"
  },
  {
    "id": 440,
    "nome": "happiny",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 6,
    "peso": 244,
    "cor": "pink"
  },
  {
    "id": 441,
    "nome": "chatot",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 4,
    "altura": 5,
    "peso": 19,
    "cor": "black"
  },
  {
    "id": 442,
    "nome": "spiritomb",
    "tipos": [
      "ghost",
      "dark"
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 1080,
    "cor": "purple"
  },
  {
    "id": 443,
    "nome": "gible",
    "tipos": [
      "dragon",
      "ground"
    ],
    "geracao": 4,
    "altura": 7,
    "peso": 205,
    "cor": "blue"
  },
  {
    "id": 444,
    "nome": "gabite",
    "tipos": [
      "dragon",
      "ground"
    ],
    "geracao": 4,
    "altura": 14,
    "peso": 560,
    "cor": "blue"
  },
  {
    "id": 445,
    "nome": "garchomp",
    "tipos": [
      "dragon",
      "ground"
    ],
    "geracao": 4,
    "altura": 19,
    "peso": 950,
    "cor": "blue"
  },
  {
    "id": 446,
    "nome": "munchlax",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 6,
    "peso": 1050,
    "cor": "black"
  },
  {
    "id": 447,
    "nome": "riolu",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 4,
    "altura": 7,
    "peso": 202,
    "cor": "blue"
  },
  {
    "id": 448,
    "nome": "lucario",
    "tipos": [
      "fighting",
      "steel"
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 540,
    "cor": "blue"
  },
  {
    "id": 449,
    "nome": "hippopotas",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 4,
    "altura": 8,
    "peso": 495,
    "cor": "brown"
  },
  {
    "id": 450,
    "nome": "hippowdon",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 4,
    "altura": 20,
    "peso": 3000,
    "cor": "brown"
  },
  {
    "id": 451,
    "nome": "skorupi",
    "tipos": [
      "poison",
      "bug"
    ],
    "geracao": 4,
    "altura": 8,
    "peso": 120,
    "cor": "purple"
  },
  {
    "id": 452,
    "nome": "drapion",
    "tipos": [
      "poison",
      "dark"
    ],
    "geracao": 4,
    "altura": 13,
    "peso": 615,
    "cor": "purple"
  },
  {
    "id": 453,
    "nome": "croagunk",
    "tipos": [
      "poison",
      "fighting"
    ],
    "geracao": 4,
    "altura": 7,
    "peso": 230,
    "cor": "blue"
  },
  {
    "id": 454,
    "nome": "toxicroak",
    "tipos": [
      "poison",
      "fighting"
    ],
    "geracao": 4,
    "altura": 13,
    "peso": 444,
    "cor": "blue"
  },
  {
    "id": 455,
    "nome": "carnivine",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 14,
    "peso": 270,
    "cor": "green"
  },
  {
    "id": 456,
    "nome": "finneon",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 70,
    "cor": "blue"
  },
  {
    "id": 457,
    "nome": "lumineon",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 240,
    "cor": "blue"
  },
  {
    "id": 458,
    "nome": "mantyke",
    "tipos": [
      "water",
      "flying"
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 650,
    "cor": "blue"
  },
  {
    "id": 459,
    "nome": "snover",
    "tipos": [
      "grass",
      "ice"
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 505,
    "cor": "white"
  },
  {
    "id": 460,
    "nome": "abomasnow",
    "tipos": [
      "grass",
      "ice"
    ],
    "geracao": 4,
    "altura": 22,
    "peso": 1355,
    "cor": "white"
  },
  {
    "id": 461,
    "nome": "weavile",
    "tipos": [
      "dark",
      "ice"
    ],
    "geracao": 4,
    "altura": 11,
    "peso": 340,
    "cor": "black"
  },
  {
    "id": 462,
    "nome": "magnezone",
    "tipos": [
      "electric",
      "steel"
    ],
    "geracao": 4,
    "altura": 12,
    "peso": 1800,
    "cor": "gray"
  },
  {
    "id": 463,
    "nome": "lickilicky",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 17,
    "peso": 1400,
    "cor": "pink"
  },
  {
    "id": 464,
    "nome": "rhyperior",
    "tipos": [
      "ground",
      "rock"
    ],
    "geracao": 4,
    "altura": 24,
    "peso": 2828,
    "cor": "gray"
  },
  {
    "id": 465,
    "nome": "tangrowth",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 20,
    "peso": 1286,
    "cor": "blue"
  },
  {
    "id": 466,
    "nome": "electivire",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 4,
    "altura": 18,
    "peso": 1386,
    "cor": "yellow"
  },
  {
    "id": 467,
    "nome": "magmortar",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 4,
    "altura": 16,
    "peso": 680,
    "cor": "red"
  },
  {
    "id": 468,
    "nome": "togekiss",
    "tipos": [
      "fairy",
      "flying"
    ],
    "geracao": 4,
    "altura": 15,
    "peso": 380,
    "cor": "white"
  },
  {
    "id": 469,
    "nome": "yanmega",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 4,
    "altura": 19,
    "peso": 515,
    "cor": "green"
  },
  {
    "id": 470,
    "nome": "leafeon",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 10,
    "peso": 255,
    "cor": "green"
  },
  {
    "id": 471,
    "nome": "glaceon",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 4,
    "altura": 8,
    "peso": 259,
    "cor": "blue"
  },
  {
    "id": 472,
    "nome": "gliscor",
    "tipos": [
      "ground",
      "flying"
    ],
    "geracao": 4,
    "altura": 20,
    "peso": 425,
    "cor": "purple"
  },
  {
    "id": 473,
    "nome": "mamoswine",
    "tipos": [
      "ice",
      "ground"
    ],
    "geracao": 4,
    "altura": 25,
    "peso": 2910,
    "cor": "brown"
  },
  {
    "id": 474,
    "nome": "porygon-z",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 9,
    "peso": 340,
    "cor": "red"
  },
  {
    "id": 475,
    "nome": "gallade",
    "tipos": [
      "psychic",
      "fighting"
    ],
    "geracao": 4,
    "altura": 16,
    "peso": 520,
    "cor": "white"
  },
  {
    "id": 476,
    "nome": "probopass",
    "tipos": [
      "rock",
      "steel"
    ],
    "geracao": 4,
    "altura": 14,
    "peso": 3400,
    "cor": "gray"
  },
  {
    "id": 477,
    "nome": "dusknoir",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 4,
    "altura": 22,
    "peso": 1066,
    "cor": "black"
  },
  {
    "id": 478,
    "nome": "froslass",
    "tipos": [
      "ice",
      "ghost"
    ],
    "geracao": 4,
    "altura": 13,
    "peso": 266,
    "cor": "white"
  },
  {
    "id": 479,
    "nome": "rotom",
    "tipos": [
      "electric",
      "ghost"
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 3,
    "cor": "red"
  },
  {
    "id": 480,
    "nome": "uxie",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 3,
    "cor": "yellow"
  },
  {
    "id": 481,
    "nome": "mesprit",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 3,
    "cor": "pink"
  },
  {
    "id": 482,
    "nome": "azelf",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 3,
    "cor": "blue"
  },
  {
    "id": 483,
    "nome": "dialga",
    "tipos": [
      "steel",
      "dragon"
    ],
    "geracao": 4,
    "altura": 54,
    "peso": 6830,
    "cor": "white"
  },
  {
    "id": 484,
    "nome": "palkia",
    "tipos": [
      "water",
      "dragon"
    ],
    "geracao": 4,
    "altura": 42,
    "peso": 3360,
    "cor": "purple"
  },
  {
    "id": 485,
    "nome": "heatran",
    "tipos": [
      "fire",
      "steel"
    ],
    "geracao": 4,
    "altura": 17,
    "peso": 4300,
    "cor": "brown"
  },
  {
    "id": 486,
    "nome": "regigigas",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 37,
    "peso": 4200,
    "cor": "white"
  },
  {
    "id": 487,
    "nome": "giratina-altered",
    "tipos": [
      "ghost",
      "dragon"
    ],
    "geracao": 4,
    "altura": 45,
    "peso": 7500,
    "cor": "black"
  },
  {
    "id": 488,
    "nome": "cresselia",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 4,
    "altura": 15,
    "peso": 856,
    "cor": "yellow"
  },
  {
    "id": 489,
    "nome": "phione",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 4,
    "peso": 31,
    "cor": "blue"
  },
  {
    "id": 490,
    "nome": "manaphy",
    "tipos": [
      "water",
      null
    ],
    "geracao": 4,
    "altura": 3,
    "peso": 14,
    "cor": "blue"
  },
  {
    "id": 491,
    "nome": "darkrai",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 4,
    "altura": 15,
    "peso": 505,
    "cor": "black"
  },
  {
    "id": 492,
    "nome": "shaymin-land",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 4,
    "altura": 2,
    "peso": 21,
    "cor": "green"
  },
  {
    "id": 493,
    "nome": "arceus",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 4,
    "altura": 32,
    "peso": 3200,
    "cor": "white"
  },
  {
    "id": 494,
    "nome": "victini",
    "tipos": [
      "psychic",
      "fire"
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 40,
    "cor": "yellow"
  },
  {
    "id": 495,
    "nome": "snivy",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 81,
    "cor": "green"
  },
  {
    "id": 496,
    "nome": "servine",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 8,
    "peso": 160,
    "cor": "green"
  },
  {
    "id": 497,
    "nome": "serperior",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 33,
    "peso": 630,
    "cor": "green"
  },
  {
    "id": 498,
    "nome": "tepig",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 99,
    "cor": "red"
  },
  {
    "id": 499,
    "nome": "pignite",
    "tipos": [
      "fire",
      "fighting"
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 555,
    "cor": "red"
  },
  {
    "id": 500,
    "nome": "emboar",
    "tipos": [
      "fire",
      "fighting"
    ],
    "geracao": 5,
    "altura": 16,
    "peso": 1500,
    "cor": "red"
  },
  {
    "id": 501,
    "nome": "oshawott",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 59,
    "cor": "blue"
  },
  {
    "id": 502,
    "nome": "dewott",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 8,
    "peso": 245,
    "cor": "blue"
  },
  {
    "id": 503,
    "nome": "samurott",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 946,
    "cor": "blue"
  },
  {
    "id": 504,
    "nome": "patrat",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 116,
    "cor": "brown"
  },
  {
    "id": 505,
    "nome": "watchog",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 270,
    "cor": "brown"
  },
  {
    "id": 506,
    "nome": "lillipup",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 41,
    "cor": "brown"
  },
  {
    "id": 507,
    "nome": "herdier",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 9,
    "peso": 147,
    "cor": "gray"
  },
  {
    "id": 508,
    "nome": "stoutland",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 610,
    "cor": "gray"
  },
  {
    "id": 509,
    "nome": "purrloin",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 101,
    "cor": "purple"
  },
  {
    "id": 510,
    "nome": "liepard",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 375,
    "cor": "purple"
  },
  {
    "id": 511,
    "nome": "pansage",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 105,
    "cor": "green"
  },
  {
    "id": 512,
    "nome": "simisage",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 305,
    "cor": "green"
  },
  {
    "id": 513,
    "nome": "pansear",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 110,
    "cor": "red"
  },
  {
    "id": 514,
    "nome": "simisear",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 280,
    "cor": "red"
  },
  {
    "id": 515,
    "nome": "panpour",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 135,
    "cor": "blue"
  },
  {
    "id": 516,
    "nome": "simipour",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 290,
    "cor": "blue"
  },
  {
    "id": 517,
    "nome": "munna",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 233,
    "cor": "pink"
  },
  {
    "id": 518,
    "nome": "musharna",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 605,
    "cor": "pink"
  },
  {
    "id": 519,
    "nome": "pidove",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 21,
    "cor": "gray"
  },
  {
    "id": 520,
    "nome": "tranquill",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 150,
    "cor": "gray"
  },
  {
    "id": 521,
    "nome": "unfezant",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 290,
    "cor": "gray"
  },
  {
    "id": 522,
    "nome": "blitzle",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 5,
    "altura": 8,
    "peso": 298,
    "cor": "black"
  },
  {
    "id": 523,
    "nome": "zebstrika",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 5,
    "altura": 16,
    "peso": 795,
    "cor": "black"
  },
  {
    "id": 524,
    "nome": "roggenrola",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 180,
    "cor": "blue"
  },
  {
    "id": 525,
    "nome": "boldore",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 5,
    "altura": 9,
    "peso": 1020,
    "cor": "blue"
  },
  {
    "id": 526,
    "nome": "gigalith",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 5,
    "altura": 17,
    "peso": 2600,
    "cor": "blue"
  },
  {
    "id": 527,
    "nome": "woobat",
    "tipos": [
      "psychic",
      "flying"
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 21,
    "cor": "blue"
  },
  {
    "id": 528,
    "nome": "swoobat",
    "tipos": [
      "psychic",
      "flying"
    ],
    "geracao": 5,
    "altura": 9,
    "peso": 105,
    "cor": "blue"
  },
  {
    "id": 529,
    "nome": "drilbur",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 85,
    "cor": "gray"
  },
  {
    "id": 530,
    "nome": "excadrill",
    "tipos": [
      "ground",
      "steel"
    ],
    "geracao": 5,
    "altura": 7,
    "peso": 404,
    "cor": "gray"
  },
  {
    "id": 531,
    "nome": "audino",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 310,
    "cor": "pink"
  },
  {
    "id": 532,
    "nome": "timburr",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 125,
    "cor": "gray"
  },
  {
    "id": 533,
    "nome": "gurdurr",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 400,
    "cor": "gray"
  },
  {
    "id": 534,
    "nome": "conkeldurr",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 870,
    "cor": "brown"
  },
  {
    "id": 535,
    "nome": "tympole",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 45,
    "cor": "blue"
  },
  {
    "id": 536,
    "nome": "palpitoad",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 5,
    "altura": 8,
    "peso": 170,
    "cor": "blue"
  },
  {
    "id": 537,
    "nome": "seismitoad",
    "tipos": [
      "water",
      "ground"
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 620,
    "cor": "blue"
  },
  {
    "id": 538,
    "nome": "throh",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 5,
    "altura": 13,
    "peso": 555,
    "cor": "red"
  },
  {
    "id": 539,
    "nome": "sawk",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 510,
    "cor": "blue"
  },
  {
    "id": 540,
    "nome": "sewaddle",
    "tipos": [
      "bug",
      "grass"
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 25,
    "cor": "yellow"
  },
  {
    "id": 541,
    "nome": "swadloon",
    "tipos": [
      "bug",
      "grass"
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 73,
    "cor": "green"
  },
  {
    "id": 542,
    "nome": "leavanny",
    "tipos": [
      "bug",
      "grass"
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 205,
    "cor": "yellow"
  },
  {
    "id": 543,
    "nome": "venipede",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 53,
    "cor": "red"
  },
  {
    "id": 544,
    "nome": "whirlipede",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 585,
    "cor": "gray"
  },
  {
    "id": 545,
    "nome": "scolipede",
    "tipos": [
      "bug",
      "poison"
    ],
    "geracao": 5,
    "altura": 25,
    "peso": 2005,
    "cor": "red"
  },
  {
    "id": 546,
    "nome": "cottonee",
    "tipos": [
      "grass",
      "fairy"
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 6,
    "cor": "green"
  },
  {
    "id": 547,
    "nome": "whimsicott",
    "tipos": [
      "grass",
      "fairy"
    ],
    "geracao": 5,
    "altura": 7,
    "peso": 66,
    "cor": "green"
  },
  {
    "id": 548,
    "nome": "petilil",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 66,
    "cor": "green"
  },
  {
    "id": 549,
    "nome": "lilligant",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 163,
    "cor": "green"
  },
  {
    "id": 550,
    "nome": "basculin-red-striped",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 180,
    "cor": "green"
  },
  {
    "id": 551,
    "nome": "sandile",
    "tipos": [
      "ground",
      "dark"
    ],
    "geracao": 5,
    "altura": 7,
    "peso": 152,
    "cor": "brown"
  },
  {
    "id": 552,
    "nome": "krokorok",
    "tipos": [
      "ground",
      "dark"
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 334,
    "cor": "brown"
  },
  {
    "id": 553,
    "nome": "krookodile",
    "tipos": [
      "ground",
      "dark"
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 963,
    "cor": "red"
  },
  {
    "id": 554,
    "nome": "darumaka",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 375,
    "cor": "red"
  },
  {
    "id": 555,
    "nome": "darmanitan-standard",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 5,
    "altura": 13,
    "peso": 929,
    "cor": "red"
  },
  {
    "id": 556,
    "nome": "maractus",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 280,
    "cor": "green"
  },
  {
    "id": 557,
    "nome": "dwebble",
    "tipos": [
      "bug",
      "rock"
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 145,
    "cor": "red"
  },
  {
    "id": 558,
    "nome": "crustle",
    "tipos": [
      "bug",
      "rock"
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 2000,
    "cor": "red"
  },
  {
    "id": 559,
    "nome": "scraggy",
    "tipos": [
      "dark",
      "fighting"
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 118,
    "cor": "yellow"
  },
  {
    "id": 560,
    "nome": "scrafty",
    "tipos": [
      "dark",
      "fighting"
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 300,
    "cor": "red"
  },
  {
    "id": 561,
    "nome": "sigilyph",
    "tipos": [
      "psychic",
      "flying"
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 140,
    "cor": "black"
  },
  {
    "id": 562,
    "nome": "yamask",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 15,
    "cor": "black"
  },
  {
    "id": 563,
    "nome": "cofagrigus",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 5,
    "altura": 17,
    "peso": 765,
    "cor": "yellow"
  },
  {
    "id": 564,
    "nome": "tirtouga",
    "tipos": [
      "water",
      "rock"
    ],
    "geracao": 5,
    "altura": 7,
    "peso": 165,
    "cor": "blue"
  },
  {
    "id": 565,
    "nome": "carracosta",
    "tipos": [
      "water",
      "rock"
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 810,
    "cor": "blue"
  },
  {
    "id": 566,
    "nome": "archen",
    "tipos": [
      "rock",
      "flying"
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 95,
    "cor": "yellow"
  },
  {
    "id": 567,
    "nome": "archeops",
    "tipos": [
      "rock",
      "flying"
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 320,
    "cor": "yellow"
  },
  {
    "id": 568,
    "nome": "trubbish",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 310,
    "cor": "green"
  },
  {
    "id": 569,
    "nome": "garbodor",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 5,
    "altura": 19,
    "peso": 1073,
    "cor": "green"
  },
  {
    "id": 570,
    "nome": "zorua",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 5,
    "altura": 7,
    "peso": 125,
    "cor": "gray"
  },
  {
    "id": 571,
    "nome": "zoroark",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 5,
    "altura": 16,
    "peso": 811,
    "cor": "gray"
  },
  {
    "id": 572,
    "nome": "minccino",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 58,
    "cor": "gray"
  },
  {
    "id": 573,
    "nome": "cinccino",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 75,
    "cor": "gray"
  },
  {
    "id": 574,
    "nome": "gothita",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 58,
    "cor": "purple"
  },
  {
    "id": 575,
    "nome": "gothorita",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 7,
    "peso": 180,
    "cor": "purple"
  },
  {
    "id": 576,
    "nome": "gothitelle",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 440,
    "cor": "purple"
  },
  {
    "id": 577,
    "nome": "solosis",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 10,
    "cor": "green"
  },
  {
    "id": 578,
    "nome": "duosion",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 80,
    "cor": "green"
  },
  {
    "id": 579,
    "nome": "reuniclus",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 201,
    "cor": "green"
  },
  {
    "id": 580,
    "nome": "ducklett",
    "tipos": [
      "water",
      "flying"
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 55,
    "cor": "blue"
  },
  {
    "id": 581,
    "nome": "swanna",
    "tipos": [
      "water",
      "flying"
    ],
    "geracao": 5,
    "altura": 13,
    "peso": 242,
    "cor": "white"
  },
  {
    "id": 582,
    "nome": "vanillite",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 57,
    "cor": "white"
  },
  {
    "id": 583,
    "nome": "vanillish",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 410,
    "cor": "white"
  },
  {
    "id": 584,
    "nome": "vanilluxe",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 5,
    "altura": 13,
    "peso": 575,
    "cor": "white"
  },
  {
    "id": 585,
    "nome": "deerling",
    "tipos": [
      "normal",
      "grass"
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 195,
    "cor": "pink"
  },
  {
    "id": 586,
    "nome": "sawsbuck",
    "tipos": [
      "normal",
      "grass"
    ],
    "geracao": 5,
    "altura": 19,
    "peso": 925,
    "cor": "brown"
  },
  {
    "id": 587,
    "nome": "emolga",
    "tipos": [
      "electric",
      "flying"
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 50,
    "cor": "white"
  },
  {
    "id": 588,
    "nome": "karrablast",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 59,
    "cor": "blue"
  },
  {
    "id": 589,
    "nome": "escavalier",
    "tipos": [
      "bug",
      "steel"
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 330,
    "cor": "gray"
  },
  {
    "id": 590,
    "nome": "foongus",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 5,
    "altura": 2,
    "peso": 10,
    "cor": "white"
  },
  {
    "id": 591,
    "nome": "amoonguss",
    "tipos": [
      "grass",
      "poison"
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 105,
    "cor": "white"
  },
  {
    "id": 592,
    "nome": "frillish-male",
    "tipos": [
      "water",
      "ghost"
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 330,
    "cor": "white"
  },
  {
    "id": 593,
    "nome": "jellicent-male",
    "tipos": [
      "water",
      "ghost"
    ],
    "geracao": 5,
    "altura": 22,
    "peso": 1350,
    "cor": "white"
  },
  {
    "id": 594,
    "nome": "alomomola",
    "tipos": [
      "water",
      null
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 316,
    "cor": "pink"
  },
  {
    "id": 595,
    "nome": "joltik",
    "tipos": [
      "bug",
      "electric"
    ],
    "geracao": 5,
    "altura": 1,
    "peso": 6,
    "cor": "yellow"
  },
  {
    "id": 596,
    "nome": "galvantula",
    "tipos": [
      "bug",
      "electric"
    ],
    "geracao": 5,
    "altura": 8,
    "peso": 143,
    "cor": "yellow"
  },
  {
    "id": 597,
    "nome": "ferroseed",
    "tipos": [
      "grass",
      "steel"
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 188,
    "cor": "gray"
  },
  {
    "id": 598,
    "nome": "ferrothorn",
    "tipos": [
      "grass",
      "steel"
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 1100,
    "cor": "gray"
  },
  {
    "id": 599,
    "nome": "klink",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 210,
    "cor": "gray"
  },
  {
    "id": 600,
    "nome": "klang",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 510,
    "cor": "gray"
  },
  {
    "id": 601,
    "nome": "klinklang",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 810,
    "cor": "gray"
  },
  {
    "id": 602,
    "nome": "tynamo",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 5,
    "altura": 2,
    "peso": 3,
    "cor": "white"
  },
  {
    "id": 603,
    "nome": "eelektrik",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 220,
    "cor": "blue"
  },
  {
    "id": 604,
    "nome": "eelektross",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 5,
    "altura": 21,
    "peso": 805,
    "cor": "blue"
  },
  {
    "id": 605,
    "nome": "elgyem",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 90,
    "cor": "blue"
  },
  {
    "id": 606,
    "nome": "beheeyem",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 345,
    "cor": "brown"
  },
  {
    "id": 607,
    "nome": "litwick",
    "tipos": [
      "ghost",
      "fire"
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 31,
    "cor": "white"
  },
  {
    "id": 608,
    "nome": "lampent",
    "tipos": [
      "ghost",
      "fire"
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 130,
    "cor": "black"
  },
  {
    "id": 609,
    "nome": "chandelure",
    "tipos": [
      "ghost",
      "fire"
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 343,
    "cor": "black"
  },
  {
    "id": 610,
    "nome": "axew",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 180,
    "cor": "green"
  },
  {
    "id": 611,
    "nome": "fraxure",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 360,
    "cor": "green"
  },
  {
    "id": 612,
    "nome": "haxorus",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 5,
    "altura": 18,
    "peso": 1055,
    "cor": "yellow"
  },
  {
    "id": 613,
    "nome": "cubchoo",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 85,
    "cor": "white"
  },
  {
    "id": 614,
    "nome": "beartic",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 5,
    "altura": 26,
    "peso": 2600,
    "cor": "white"
  },
  {
    "id": 615,
    "nome": "cryogonal",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 1480,
    "cor": "blue"
  },
  {
    "id": 616,
    "nome": "shelmet",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 5,
    "altura": 4,
    "peso": 77,
    "cor": "red"
  },
  {
    "id": 617,
    "nome": "accelgor",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 5,
    "altura": 8,
    "peso": 253,
    "cor": "red"
  },
  {
    "id": 618,
    "nome": "stunfisk",
    "tipos": [
      "ground",
      "electric"
    ],
    "geracao": 5,
    "altura": 7,
    "peso": 110,
    "cor": "brown"
  },
  {
    "id": 619,
    "nome": "mienfoo",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 5,
    "altura": 9,
    "peso": 200,
    "cor": "yellow"
  },
  {
    "id": 620,
    "nome": "mienshao",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 355,
    "cor": "purple"
  },
  {
    "id": 621,
    "nome": "druddigon",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 5,
    "altura": 16,
    "peso": 1390,
    "cor": "red"
  },
  {
    "id": 622,
    "nome": "golett",
    "tipos": [
      "ground",
      "ghost"
    ],
    "geracao": 5,
    "altura": 10,
    "peso": 920,
    "cor": "green"
  },
  {
    "id": 623,
    "nome": "golurk",
    "tipos": [
      "ground",
      "ghost"
    ],
    "geracao": 5,
    "altura": 28,
    "peso": 3300,
    "cor": "green"
  },
  {
    "id": 624,
    "nome": "pawniard",
    "tipos": [
      "dark",
      "steel"
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 102,
    "cor": "red"
  },
  {
    "id": 625,
    "nome": "bisharp",
    "tipos": [
      "dark",
      "steel"
    ],
    "geracao": 5,
    "altura": 16,
    "peso": 700,
    "cor": "red"
  },
  {
    "id": 626,
    "nome": "bouffalant",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 5,
    "altura": 16,
    "peso": 946,
    "cor": "brown"
  },
  {
    "id": 627,
    "nome": "rufflet",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 105,
    "cor": "white"
  },
  {
    "id": 628,
    "nome": "braviary",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 410,
    "cor": "red"
  },
  {
    "id": 629,
    "nome": "vullaby",
    "tipos": [
      "dark",
      "flying"
    ],
    "geracao": 5,
    "altura": 5,
    "peso": 90,
    "cor": "brown"
  },
  {
    "id": 630,
    "nome": "mandibuzz",
    "tipos": [
      "dark",
      "flying"
    ],
    "geracao": 5,
    "altura": 12,
    "peso": 395,
    "cor": "brown"
  },
  {
    "id": 631,
    "nome": "heatmor",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 580,
    "cor": "red"
  },
  {
    "id": 632,
    "nome": "durant",
    "tipos": [
      "bug",
      "steel"
    ],
    "geracao": 5,
    "altura": 3,
    "peso": 330,
    "cor": "gray"
  },
  {
    "id": 633,
    "nome": "deino",
    "tipos": [
      "dark",
      "dragon"
    ],
    "geracao": 5,
    "altura": 8,
    "peso": 173,
    "cor": "blue"
  },
  {
    "id": 634,
    "nome": "zweilous",
    "tipos": [
      "dark",
      "dragon"
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 500,
    "cor": "blue"
  },
  {
    "id": 635,
    "nome": "hydreigon",
    "tipos": [
      "dark",
      "dragon"
    ],
    "geracao": 5,
    "altura": 18,
    "peso": 1600,
    "cor": "blue"
  },
  {
    "id": 636,
    "nome": "larvesta",
    "tipos": [
      "bug",
      "fire"
    ],
    "geracao": 5,
    "altura": 11,
    "peso": 288,
    "cor": "white"
  },
  {
    "id": 637,
    "nome": "volcarona",
    "tipos": [
      "bug",
      "fire"
    ],
    "geracao": 5,
    "altura": 16,
    "peso": 460,
    "cor": "white"
  },
  {
    "id": 638,
    "nome": "cobalion",
    "tipos": [
      "steel",
      "fighting"
    ],
    "geracao": 5,
    "altura": 21,
    "peso": 2500,
    "cor": "blue"
  },
  {
    "id": 639,
    "nome": "terrakion",
    "tipos": [
      "rock",
      "fighting"
    ],
    "geracao": 5,
    "altura": 19,
    "peso": 2600,
    "cor": "gray"
  },
  {
    "id": 640,
    "nome": "virizion",
    "tipos": [
      "grass",
      "fighting"
    ],
    "geracao": 5,
    "altura": 20,
    "peso": 2000,
    "cor": "green"
  },
  {
    "id": 641,
    "nome": "tornadus-incarnate",
    "tipos": [
      "flying",
      null
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 630,
    "cor": "green"
  },
  {
    "id": 642,
    "nome": "thundurus-incarnate",
    "tipos": [
      "electric",
      "flying"
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 610,
    "cor": "blue"
  },
  {
    "id": 643,
    "nome": "reshiram",
    "tipos": [
      "dragon",
      "fire"
    ],
    "geracao": 5,
    "altura": 32,
    "peso": 3300,
    "cor": "white"
  },
  {
    "id": 644,
    "nome": "zekrom",
    "tipos": [
      "dragon",
      "electric"
    ],
    "geracao": 5,
    "altura": 29,
    "peso": 3450,
    "cor": "black"
  },
  {
    "id": 645,
    "nome": "landorus-incarnate",
    "tipos": [
      "ground",
      "flying"
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 680,
    "cor": "brown"
  },
  {
    "id": 646,
    "nome": "kyurem",
    "tipos": [
      "dragon",
      "ice"
    ],
    "geracao": 5,
    "altura": 30,
    "peso": 3250,
    "cor": "gray"
  },
  {
    "id": 647,
    "nome": "keldeo-ordinary",
    "tipos": [
      "water",
      "fighting"
    ],
    "geracao": 5,
    "altura": 14,
    "peso": 485,
    "cor": "yellow"
  },
  {
    "id": 648,
    "nome": "meloetta-aria",
    "tipos": [
      "normal",
      "psychic"
    ],
    "geracao": 5,
    "altura": 6,
    "peso": 65,
    "cor": "white"
  },
  {
    "id": 649,
    "nome": "genesect",
    "tipos": [
      "bug",
      "steel"
    ],
    "geracao": 5,
    "altura": 15,
    "peso": 825,
    "cor": "purple"
  },
  {
    "id": 650,
    "nome": "chespin",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 6,
    "altura": 4,
    "peso": 90,
    "cor": "green"
  },
  {
    "id": 651,
    "nome": "quilladin",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 6,
    "altura": 7,
    "peso": 290,
    "cor": "green"
  },
  {
    "id": 652,
    "nome": "chesnaught",
    "tipos": [
      "grass",
      "fighting"
    ],
    "geracao": 6,
    "altura": 16,
    "peso": 900,
    "cor": "green"
  },
  {
    "id": 653,
    "nome": "fennekin",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 6,
    "altura": 4,
    "peso": 94,
    "cor": "red"
  },
  {
    "id": 654,
    "nome": "braixen",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 6,
    "altura": 10,
    "peso": 145,
    "cor": "red"
  },
  {
    "id": 655,
    "nome": "delphox",
    "tipos": [
      "fire",
      "psychic"
    ],
    "geracao": 6,
    "altura": 15,
    "peso": 390,
    "cor": "red"
  },
  {
    "id": 656,
    "nome": "froakie",
    "tipos": [
      "water",
      null
    ],
    "geracao": 6,
    "altura": 3,
    "peso": 70,
    "cor": "blue"
  },
  {
    "id": 657,
    "nome": "frogadier",
    "tipos": [
      "water",
      null
    ],
    "geracao": 6,
    "altura": 6,
    "peso": 109,
    "cor": "blue"
  },
  {
    "id": 658,
    "nome": "greninja",
    "tipos": [
      "water",
      "dark"
    ],
    "geracao": 6,
    "altura": 15,
    "peso": 400,
    "cor": "blue"
  },
  {
    "id": 659,
    "nome": "bunnelby",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 6,
    "altura": 4,
    "peso": 50,
    "cor": "brown"
  },
  {
    "id": 660,
    "nome": "diggersby",
    "tipos": [
      "normal",
      "ground"
    ],
    "geracao": 6,
    "altura": 10,
    "peso": 424,
    "cor": "brown"
  },
  {
    "id": 661,
    "nome": "fletchling",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 6,
    "altura": 3,
    "peso": 17,
    "cor": "red"
  },
  {
    "id": 662,
    "nome": "fletchinder",
    "tipos": [
      "fire",
      "flying"
    ],
    "geracao": 6,
    "altura": 7,
    "peso": 160,
    "cor": "red"
  },
  {
    "id": 663,
    "nome": "talonflame",
    "tipos": [
      "fire",
      "flying"
    ],
    "geracao": 6,
    "altura": 12,
    "peso": 245,
    "cor": "red"
  },
  {
    "id": 664,
    "nome": "scatterbug",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 6,
    "altura": 3,
    "peso": 25,
    "cor": "black"
  },
  {
    "id": 665,
    "nome": "spewpa",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 6,
    "altura": 3,
    "peso": 84,
    "cor": "black"
  },
  {
    "id": 666,
    "nome": "vivillon",
    "tipos": [
      "bug",
      "flying"
    ],
    "geracao": 6,
    "altura": 12,
    "peso": 170,
    "cor": "white"
  },
  {
    "id": 667,
    "nome": "litleo",
    "tipos": [
      "fire",
      "normal"
    ],
    "geracao": 6,
    "altura": 6,
    "peso": 135,
    "cor": "brown"
  },
  {
    "id": 668,
    "nome": "pyroar-male",
    "tipos": [
      "fire",
      "normal"
    ],
    "geracao": 6,
    "altura": 15,
    "peso": 815,
    "cor": "brown"
  },
  {
    "id": 669,
    "nome": "flabebe",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 1,
    "peso": 1,
    "cor": "white"
  },
  {
    "id": 670,
    "nome": "floette",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 2,
    "peso": 9,
    "cor": "white"
  },
  {
    "id": 671,
    "nome": "florges",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 11,
    "peso": 100,
    "cor": "white"
  },
  {
    "id": 672,
    "nome": "skiddo",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 6,
    "altura": 9,
    "peso": 310,
    "cor": "brown"
  },
  {
    "id": 673,
    "nome": "gogoat",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 6,
    "altura": 17,
    "peso": 910,
    "cor": "brown"
  },
  {
    "id": 674,
    "nome": "pancham",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 6,
    "altura": 6,
    "peso": 80,
    "cor": "white"
  },
  {
    "id": 675,
    "nome": "pangoro",
    "tipos": [
      "fighting",
      "dark"
    ],
    "geracao": 6,
    "altura": 21,
    "peso": 1360,
    "cor": "white"
  },
  {
    "id": 676,
    "nome": "furfrou",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 6,
    "altura": 12,
    "peso": 280,
    "cor": "white"
  },
  {
    "id": 677,
    "nome": "espurr",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 6,
    "altura": 3,
    "peso": 35,
    "cor": "gray"
  },
  {
    "id": 678,
    "nome": "meowstic-male",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 6,
    "altura": 6,
    "peso": 85,
    "cor": "blue"
  },
  {
    "id": 679,
    "nome": "honedge",
    "tipos": [
      "steel",
      "ghost"
    ],
    "geracao": 6,
    "altura": 8,
    "peso": 20,
    "cor": "brown"
  },
  {
    "id": 680,
    "nome": "doublade",
    "tipos": [
      "steel",
      "ghost"
    ],
    "geracao": 6,
    "altura": 8,
    "peso": 45,
    "cor": "brown"
  },
  {
    "id": 681,
    "nome": "aegislash-shield",
    "tipos": [
      "steel",
      "ghost"
    ],
    "geracao": 6,
    "altura": 17,
    "peso": 530,
    "cor": "brown"
  },
  {
    "id": 682,
    "nome": "spritzee",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 2,
    "peso": 5,
    "cor": "pink"
  },
  {
    "id": 683,
    "nome": "aromatisse",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 8,
    "peso": 155,
    "cor": "pink"
  },
  {
    "id": 684,
    "nome": "swirlix",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 4,
    "peso": 35,
    "cor": "white"
  },
  {
    "id": 685,
    "nome": "slurpuff",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 8,
    "peso": 50,
    "cor": "white"
  },
  {
    "id": 686,
    "nome": "inkay",
    "tipos": [
      "dark",
      "psychic"
    ],
    "geracao": 6,
    "altura": 4,
    "peso": 35,
    "cor": "blue"
  },
  {
    "id": 687,
    "nome": "malamar",
    "tipos": [
      "dark",
      "psychic"
    ],
    "geracao": 6,
    "altura": 15,
    "peso": 470,
    "cor": "blue"
  },
  {
    "id": 688,
    "nome": "binacle",
    "tipos": [
      "rock",
      "water"
    ],
    "geracao": 6,
    "altura": 5,
    "peso": 310,
    "cor": "brown"
  },
  {
    "id": 689,
    "nome": "barbaracle",
    "tipos": [
      "rock",
      "water"
    ],
    "geracao": 6,
    "altura": 13,
    "peso": 960,
    "cor": "brown"
  },
  {
    "id": 690,
    "nome": "skrelp",
    "tipos": [
      "poison",
      "water"
    ],
    "geracao": 6,
    "altura": 5,
    "peso": 73,
    "cor": "brown"
  },
  {
    "id": 691,
    "nome": "dragalge",
    "tipos": [
      "poison",
      "dragon"
    ],
    "geracao": 6,
    "altura": 18,
    "peso": 815,
    "cor": "brown"
  },
  {
    "id": 692,
    "nome": "clauncher",
    "tipos": [
      "water",
      null
    ],
    "geracao": 6,
    "altura": 5,
    "peso": 83,
    "cor": "blue"
  },
  {
    "id": 693,
    "nome": "clawitzer",
    "tipos": [
      "water",
      null
    ],
    "geracao": 6,
    "altura": 13,
    "peso": 353,
    "cor": "blue"
  },
  {
    "id": 694,
    "nome": "helioptile",
    "tipos": [
      "electric",
      "normal"
    ],
    "geracao": 6,
    "altura": 5,
    "peso": 60,
    "cor": "yellow"
  },
  {
    "id": 695,
    "nome": "heliolisk",
    "tipos": [
      "electric",
      "normal"
    ],
    "geracao": 6,
    "altura": 10,
    "peso": 210,
    "cor": "yellow"
  },
  {
    "id": 696,
    "nome": "tyrunt",
    "tipos": [
      "rock",
      "dragon"
    ],
    "geracao": 6,
    "altura": 8,
    "peso": 260,
    "cor": "brown"
  },
  {
    "id": 697,
    "nome": "tyrantrum",
    "tipos": [
      "rock",
      "dragon"
    ],
    "geracao": 6,
    "altura": 25,
    "peso": 2700,
    "cor": "red"
  },
  {
    "id": 698,
    "nome": "amaura",
    "tipos": [
      "rock",
      "ice"
    ],
    "geracao": 6,
    "altura": 13,
    "peso": 252,
    "cor": "blue"
  },
  {
    "id": 699,
    "nome": "aurorus",
    "tipos": [
      "rock",
      "ice"
    ],
    "geracao": 6,
    "altura": 27,
    "peso": 2250,
    "cor": "blue"
  },
  {
    "id": 700,
    "nome": "sylveon",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 10,
    "peso": 235,
    "cor": "pink"
  },
  {
    "id": 701,
    "nome": "hawlucha",
    "tipos": [
      "fighting",
      "flying"
    ],
    "geracao": 6,
    "altura": 8,
    "peso": 215,
    "cor": "green"
  },
  {
    "id": 702,
    "nome": "dedenne",
    "tipos": [
      "electric",
      "fairy"
    ],
    "geracao": 6,
    "altura": 2,
    "peso": 22,
    "cor": "yellow"
  },
  {
    "id": 703,
    "nome": "carbink",
    "tipos": [
      "rock",
      "fairy"
    ],
    "geracao": 6,
    "altura": 3,
    "peso": 57,
    "cor": "gray"
  },
  {
    "id": 704,
    "nome": "goomy",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 6,
    "altura": 3,
    "peso": 28,
    "cor": "purple"
  },
  {
    "id": 705,
    "nome": "sliggoo",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 6,
    "altura": 8,
    "peso": 175,
    "cor": "purple"
  },
  {
    "id": 706,
    "nome": "goodra",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 6,
    "altura": 20,
    "peso": 1505,
    "cor": "purple"
  },
  {
    "id": 707,
    "nome": "klefki",
    "tipos": [
      "steel",
      "fairy"
    ],
    "geracao": 6,
    "altura": 2,
    "peso": 30,
    "cor": "gray"
  },
  {
    "id": 708,
    "nome": "phantump",
    "tipos": [
      "ghost",
      "grass"
    ],
    "geracao": 6,
    "altura": 4,
    "peso": 70,
    "cor": "brown"
  },
  {
    "id": 709,
    "nome": "trevenant",
    "tipos": [
      "ghost",
      "grass"
    ],
    "geracao": 6,
    "altura": 15,
    "peso": 710,
    "cor": "brown"
  },
  {
    "id": 710,
    "nome": "pumpkaboo-average",
    "tipos": [
      "ghost",
      "grass"
    ],
    "geracao": 6,
    "altura": 4,
    "peso": 50,
    "cor": "brown"
  },
  {
    "id": 711,
    "nome": "gourgeist-average",
    "tipos": [
      "ghost",
      "grass"
    ],
    "geracao": 6,
    "altura": 9,
    "peso": 125,
    "cor": "brown"
  },
  {
    "id": 712,
    "nome": "bergmite",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 6,
    "altura": 10,
    "peso": 995,
    "cor": "blue"
  },
  {
    "id": 713,
    "nome": "avalugg",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 6,
    "altura": 20,
    "peso": 5050,
    "cor": "blue"
  },
  {
    "id": 714,
    "nome": "noibat",
    "tipos": [
      "flying",
      "dragon"
    ],
    "geracao": 6,
    "altura": 5,
    "peso": 80,
    "cor": "purple"
  },
  {
    "id": 715,
    "nome": "noivern",
    "tipos": [
      "flying",
      "dragon"
    ],
    "geracao": 6,
    "altura": 15,
    "peso": 850,
    "cor": "purple"
  },
  {
    "id": 716,
    "nome": "xerneas",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 6,
    "altura": 30,
    "peso": 2150,
    "cor": "blue"
  },
  {
    "id": 717,
    "nome": "yveltal",
    "tipos": [
      "dark",
      "flying"
    ],
    "geracao": 6,
    "altura": 58,
    "peso": 2030,
    "cor": "red"
  },
  {
    "id": 718,
    "nome": "zygarde-50",
    "tipos": [
      "dragon",
      "ground"
    ],
    "geracao": 6,
    "altura": 50,
    "peso": 3050,
    "cor": "green"
  },
  {
    "id": 719,
    "nome": "diancie",
    "tipos": [
      "rock",
      "fairy"
    ],
    "geracao": 6,
    "altura": 7,
    "peso": 88,
    "cor": "pink"
  },
  {
    "id": 720,
    "nome": "hoopa",
    "tipos": [
      "psychic",
      "ghost"
    ],
    "geracao": 6,
    "altura": 5,
    "peso": 90,
    "cor": "purple"
  },
  {
    "id": 721,
    "nome": "volcanion",
    "tipos": [
      "fire",
      "water"
    ],
    "geracao": 6,
    "altura": 17,
    "peso": 1950,
    "cor": "brown"
  },
  {
    "id": 722,
    "nome": "rowlet",
    "tipos": [
      "grass",
      "flying"
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 15,
    "cor": "brown"
  },
  {
    "id": 723,
    "nome": "dartrix",
    "tipos": [
      "grass",
      "flying"
    ],
    "geracao": 7,
    "altura": 7,
    "peso": 160,
    "cor": "brown"
  },
  {
    "id": 724,
    "nome": "decidueye",
    "tipos": [
      "grass",
      "ghost"
    ],
    "geracao": 7,
    "altura": 16,
    "peso": 366,
    "cor": "brown"
  },
  {
    "id": 725,
    "nome": "litten",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 7,
    "altura": 4,
    "peso": 43,
    "cor": "red"
  },
  {
    "id": 726,
    "nome": "torracat",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 7,
    "altura": 7,
    "peso": 250,
    "cor": "red"
  },
  {
    "id": 727,
    "nome": "incineroar",
    "tipos": [
      "fire",
      "dark"
    ],
    "geracao": 7,
    "altura": 18,
    "peso": 830,
    "cor": "red"
  },
  {
    "id": 728,
    "nome": "popplio",
    "tipos": [
      "water",
      null
    ],
    "geracao": 7,
    "altura": 4,
    "peso": 75,
    "cor": "blue"
  },
  {
    "id": 729,
    "nome": "brionne",
    "tipos": [
      "water",
      null
    ],
    "geracao": 7,
    "altura": 6,
    "peso": 175,
    "cor": "blue"
  },
  {
    "id": 730,
    "nome": "primarina",
    "tipos": [
      "water",
      "fairy"
    ],
    "geracao": 7,
    "altura": 18,
    "peso": 440,
    "cor": "blue"
  },
  {
    "id": 731,
    "nome": "pikipek",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 12,
    "cor": "black"
  },
  {
    "id": 732,
    "nome": "trumbeak",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 7,
    "altura": 6,
    "peso": 148,
    "cor": "black"
  },
  {
    "id": 733,
    "nome": "toucannon",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 7,
    "altura": 11,
    "peso": 260,
    "cor": "black"
  },
  {
    "id": 734,
    "nome": "yungoos",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 7,
    "altura": 4,
    "peso": 60,
    "cor": "brown"
  },
  {
    "id": 735,
    "nome": "gumshoos",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 7,
    "altura": 7,
    "peso": 142,
    "cor": "brown"
  },
  {
    "id": 736,
    "nome": "grubbin",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 7,
    "altura": 4,
    "peso": 44,
    "cor": "gray"
  },
  {
    "id": 737,
    "nome": "charjabug",
    "tipos": [
      "bug",
      "electric"
    ],
    "geracao": 7,
    "altura": 5,
    "peso": 105,
    "cor": "green"
  },
  {
    "id": 738,
    "nome": "vikavolt",
    "tipos": [
      "bug",
      "electric"
    ],
    "geracao": 7,
    "altura": 15,
    "peso": 450,
    "cor": "blue"
  },
  {
    "id": 739,
    "nome": "crabrawler",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 7,
    "altura": 6,
    "peso": 70,
    "cor": "purple"
  },
  {
    "id": 740,
    "nome": "crabominable",
    "tipos": [
      "fighting",
      "ice"
    ],
    "geracao": 7,
    "altura": 17,
    "peso": 1800,
    "cor": "white"
  },
  {
    "id": 741,
    "nome": "oricorio-baile",
    "tipos": [
      "fire",
      "flying"
    ],
    "geracao": 7,
    "altura": 6,
    "peso": 34,
    "cor": "red"
  },
  {
    "id": 742,
    "nome": "cutiefly",
    "tipos": [
      "bug",
      "fairy"
    ],
    "geracao": 7,
    "altura": 1,
    "peso": 2,
    "cor": "yellow"
  },
  {
    "id": 743,
    "nome": "ribombee",
    "tipos": [
      "bug",
      "fairy"
    ],
    "geracao": 7,
    "altura": 2,
    "peso": 5,
    "cor": "yellow"
  },
  {
    "id": 744,
    "nome": "rockruff",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 7,
    "altura": 5,
    "peso": 92,
    "cor": "brown"
  },
  {
    "id": 745,
    "nome": "lycanroc-midday",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 7,
    "altura": 8,
    "peso": 250,
    "cor": "brown"
  },
  {
    "id": 746,
    "nome": "wishiwashi-solo",
    "tipos": [
      "water",
      null
    ],
    "geracao": 7,
    "altura": 2,
    "peso": 3,
    "cor": "blue"
  },
  {
    "id": 747,
    "nome": "mareanie",
    "tipos": [
      "poison",
      "water"
    ],
    "geracao": 7,
    "altura": 4,
    "peso": 80,
    "cor": "blue"
  },
  {
    "id": 748,
    "nome": "toxapex",
    "tipos": [
      "poison",
      "water"
    ],
    "geracao": 7,
    "altura": 7,
    "peso": 145,
    "cor": "blue"
  },
  {
    "id": 749,
    "nome": "mudbray",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 7,
    "altura": 10,
    "peso": 1100,
    "cor": "brown"
  },
  {
    "id": 750,
    "nome": "mudsdale",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 7,
    "altura": 25,
    "peso": 9200,
    "cor": "brown"
  },
  {
    "id": 751,
    "nome": "dewpider",
    "tipos": [
      "water",
      "bug"
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 40,
    "cor": "green"
  },
  {
    "id": 752,
    "nome": "araquanid",
    "tipos": [
      "water",
      "bug"
    ],
    "geracao": 7,
    "altura": 18,
    "peso": 820,
    "cor": "green"
  },
  {
    "id": 753,
    "nome": "fomantis",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 15,
    "cor": "pink"
  },
  {
    "id": 754,
    "nome": "lurantis",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 7,
    "altura": 9,
    "peso": 185,
    "cor": "pink"
  },
  {
    "id": 755,
    "nome": "morelull",
    "tipos": [
      "grass",
      "fairy"
    ],
    "geracao": 7,
    "altura": 2,
    "peso": 15,
    "cor": "purple"
  },
  {
    "id": 756,
    "nome": "shiinotic",
    "tipos": [
      "grass",
      "fairy"
    ],
    "geracao": 7,
    "altura": 10,
    "peso": 115,
    "cor": "purple"
  },
  {
    "id": 757,
    "nome": "salandit",
    "tipos": [
      "poison",
      "fire"
    ],
    "geracao": 7,
    "altura": 6,
    "peso": 48,
    "cor": "black"
  },
  {
    "id": 758,
    "nome": "salazzle",
    "tipos": [
      "poison",
      "fire"
    ],
    "geracao": 7,
    "altura": 12,
    "peso": 222,
    "cor": "black"
  },
  {
    "id": 759,
    "nome": "stufful",
    "tipos": [
      "normal",
      "fighting"
    ],
    "geracao": 7,
    "altura": 5,
    "peso": 68,
    "cor": "pink"
  },
  {
    "id": 760,
    "nome": "bewear",
    "tipos": [
      "normal",
      "fighting"
    ],
    "geracao": 7,
    "altura": 21,
    "peso": 1350,
    "cor": "pink"
  },
  {
    "id": 761,
    "nome": "bounsweet",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 32,
    "cor": "purple"
  },
  {
    "id": 762,
    "nome": "steenee",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 7,
    "altura": 7,
    "peso": 82,
    "cor": "purple"
  },
  {
    "id": 763,
    "nome": "tsareena",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 7,
    "altura": 12,
    "peso": 214,
    "cor": "purple"
  },
  {
    "id": 764,
    "nome": "comfey",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 7,
    "altura": 1,
    "peso": 3,
    "cor": "green"
  },
  {
    "id": 765,
    "nome": "oranguru",
    "tipos": [
      "normal",
      "psychic"
    ],
    "geracao": 7,
    "altura": 15,
    "peso": 760,
    "cor": "white"
  },
  {
    "id": 766,
    "nome": "passimian",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 7,
    "altura": 20,
    "peso": 828,
    "cor": "white"
  },
  {
    "id": 767,
    "nome": "wimpod",
    "tipos": [
      "bug",
      "water"
    ],
    "geracao": 7,
    "altura": 5,
    "peso": 120,
    "cor": "gray"
  },
  {
    "id": 768,
    "nome": "golisopod",
    "tipos": [
      "bug",
      "water"
    ],
    "geracao": 7,
    "altura": 20,
    "peso": 1080,
    "cor": "gray"
  },
  {
    "id": 769,
    "nome": "sandygast",
    "tipos": [
      "ghost",
      "ground"
    ],
    "geracao": 7,
    "altura": 5,
    "peso": 700,
    "cor": "brown"
  },
  {
    "id": 770,
    "nome": "palossand",
    "tipos": [
      "ghost",
      "ground"
    ],
    "geracao": 7,
    "altura": 13,
    "peso": 2500,
    "cor": "brown"
  },
  {
    "id": 771,
    "nome": "pyukumuku",
    "tipos": [
      "water",
      null
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 12,
    "cor": "black"
  },
  {
    "id": 772,
    "nome": "type-null",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 7,
    "altura": 19,
    "peso": 1205,
    "cor": "gray"
  },
  {
    "id": 773,
    "nome": "silvally",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 7,
    "altura": 23,
    "peso": 1005,
    "cor": "gray"
  },
  {
    "id": 774,
    "nome": "minior-red-meteor",
    "tipos": [
      "rock",
      "flying"
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 400,
    "cor": "brown"
  },
  {
    "id": 775,
    "nome": "komala",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 7,
    "altura": 4,
    "peso": 199,
    "cor": "blue"
  },
  {
    "id": 776,
    "nome": "turtonator",
    "tipos": [
      "fire",
      "dragon"
    ],
    "geracao": 7,
    "altura": 20,
    "peso": 2120,
    "cor": "red"
  },
  {
    "id": 777,
    "nome": "togedemaru",
    "tipos": [
      "electric",
      "steel"
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 33,
    "cor": "gray"
  },
  {
    "id": 778,
    "nome": "mimikyu-disguised",
    "tipos": [
      "ghost",
      "fairy"
    ],
    "geracao": 7,
    "altura": 2,
    "peso": 7,
    "cor": "yellow"
  },
  {
    "id": 779,
    "nome": "bruxish",
    "tipos": [
      "water",
      "psychic"
    ],
    "geracao": 7,
    "altura": 9,
    "peso": 190,
    "cor": "pink"
  },
  {
    "id": 780,
    "nome": "drampa",
    "tipos": [
      "normal",
      "dragon"
    ],
    "geracao": 7,
    "altura": 30,
    "peso": 1850,
    "cor": "white"
  },
  {
    "id": 781,
    "nome": "dhelmise",
    "tipos": [
      "ghost",
      "grass"
    ],
    "geracao": 7,
    "altura": 39,
    "peso": 2100,
    "cor": "green"
  },
  {
    "id": 782,
    "nome": "jangmo-o",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 7,
    "altura": 6,
    "peso": 297,
    "cor": "gray"
  },
  {
    "id": 783,
    "nome": "hakamo-o",
    "tipos": [
      "dragon",
      "fighting"
    ],
    "geracao": 7,
    "altura": 12,
    "peso": 470,
    "cor": "gray"
  },
  {
    "id": 784,
    "nome": "kommo-o",
    "tipos": [
      "dragon",
      "fighting"
    ],
    "geracao": 7,
    "altura": 16,
    "peso": 782,
    "cor": "gray"
  },
  {
    "id": 785,
    "nome": "tapu-koko",
    "tipos": [
      "electric",
      "fairy"
    ],
    "geracao": 7,
    "altura": 18,
    "peso": 205,
    "cor": "yellow"
  },
  {
    "id": 786,
    "nome": "tapu-lele",
    "tipos": [
      "psychic",
      "fairy"
    ],
    "geracao": 7,
    "altura": 12,
    "peso": 186,
    "cor": "pink"
  },
  {
    "id": 787,
    "nome": "tapu-bulu",
    "tipos": [
      "grass",
      "fairy"
    ],
    "geracao": 7,
    "altura": 19,
    "peso": 455,
    "cor": "red"
  },
  {
    "id": 788,
    "nome": "tapu-fini",
    "tipos": [
      "water",
      "fairy"
    ],
    "geracao": 7,
    "altura": 13,
    "peso": 212,
    "cor": "purple"
  },
  {
    "id": 789,
    "nome": "cosmog",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 7,
    "altura": 2,
    "peso": 1,
    "cor": "blue"
  },
  {
    "id": 790,
    "nome": "cosmoem",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 7,
    "altura": 1,
    "peso": 9999,
    "cor": "blue"
  },
  {
    "id": 791,
    "nome": "solgaleo",
    "tipos": [
      "psychic",
      "steel"
    ],
    "geracao": 7,
    "altura": 34,
    "peso": 2300,
    "cor": "white"
  },
  {
    "id": 792,
    "nome": "lunala",
    "tipos": [
      "psychic",
      "ghost"
    ],
    "geracao": 7,
    "altura": 40,
    "peso": 1200,
    "cor": "purple"
  },
  {
    "id": 793,
    "nome": "nihilego",
    "tipos": [
      "rock",
      "poison"
    ],
    "geracao": 7,
    "altura": 12,
    "peso": 555,
    "cor": "white"
  },
  {
    "id": 794,
    "nome": "buzzwole",
    "tipos": [
      "bug",
      "fighting"
    ],
    "geracao": 7,
    "altura": 24,
    "peso": 3336,
    "cor": "red"
  },
  {
    "id": 795,
    "nome": "pheromosa",
    "tipos": [
      "bug",
      "fighting"
    ],
    "geracao": 7,
    "altura": 18,
    "peso": 250,
    "cor": "white"
  },
  {
    "id": 796,
    "nome": "xurkitree",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 7,
    "altura": 38,
    "peso": 1000,
    "cor": "black"
  },
  {
    "id": 797,
    "nome": "celesteela",
    "tipos": [
      "steel",
      "flying"
    ],
    "geracao": 7,
    "altura": 92,
    "peso": 9999,
    "cor": "green"
  },
  {
    "id": 798,
    "nome": "kartana",
    "tipos": [
      "grass",
      "steel"
    ],
    "geracao": 7,
    "altura": 3,
    "peso": 1,
    "cor": "white"
  },
  {
    "id": 799,
    "nome": "guzzlord",
    "tipos": [
      "dark",
      "dragon"
    ],
    "geracao": 7,
    "altura": 55,
    "peso": 8880,
    "cor": "black"
  },
  {
    "id": 800,
    "nome": "necrozma",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 7,
    "altura": 24,
    "peso": 2300,
    "cor": "black"
  },
  {
    "id": 801,
    "nome": "magearna",
    "tipos": [
      "steel",
      "fairy"
    ],
    "geracao": 7,
    "altura": 10,
    "peso": 805,
    "cor": "gray"
  },
  {
    "id": 802,
    "nome": "marshadow",
    "tipos": [
      "fighting",
      "ghost"
    ],
    "geracao": 7,
    "altura": 7,
    "peso": 222,
    "cor": "gray"
  },
  {
    "id": 803,
    "nome": "poipole",
    "tipos": [
      "poison",
      null
    ],
    "geracao": 7,
    "altura": 6,
    "peso": 18,
    "cor": "purple"
  },
  {
    "id": 804,
    "nome": "naganadel",
    "tipos": [
      "poison",
      "dragon"
    ],
    "geracao": 7,
    "altura": 36,
    "peso": 1500,
    "cor": "purple"
  },
  {
    "id": 805,
    "nome": "stakataka",
    "tipos": [
      "rock",
      "steel"
    ],
    "geracao": 7,
    "altura": 55,
    "peso": 8200,
    "cor": "gray"
  },
  {
    "id": 806,
    "nome": "blacephalon",
    "tipos": [
      "fire",
      "ghost"
    ],
    "geracao": 7,
    "altura": 18,
    "peso": 130,
    "cor": "white"
  },
  {
    "id": 807,
    "nome": "zeraora",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 7,
    "altura": 15,
    "peso": 445,
    "cor": "yellow"
  },
  {
    "id": 808,
    "nome": "meltan",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 7,
    "altura": 2,
    "peso": 80,
    "cor": "gray"
  },
  {
    "id": 809,
    "nome": "melmetal",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 7,
    "altura": 25,
    "peso": 8000,
    "cor": "gray"
  },
  {
    "id": 810,
    "nome": "grookey",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 50,
    "cor": "green"
  },
  {
    "id": 811,
    "nome": "thwackey",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 8,
    "altura": 7,
    "peso": 140,
    "cor": "green"
  },
  {
    "id": 812,
    "nome": "rillaboom",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 8,
    "altura": 21,
    "peso": 900,
    "cor": "green"
  },
  {
    "id": 813,
    "nome": "scorbunny",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 45,
    "cor": "white"
  },
  {
    "id": 814,
    "nome": "raboot",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 8,
    "altura": 6,
    "peso": 90,
    "cor": "gray"
  },
  {
    "id": 815,
    "nome": "cinderace",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 8,
    "altura": 14,
    "peso": 330,
    "cor": "white"
  },
  {
    "id": 816,
    "nome": "sobble",
    "tipos": [
      "water",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 40,
    "cor": "blue"
  },
  {
    "id": 817,
    "nome": "drizzile",
    "tipos": [
      "water",
      null
    ],
    "geracao": 8,
    "altura": 7,
    "peso": 115,
    "cor": "blue"
  },
  {
    "id": 818,
    "nome": "inteleon",
    "tipos": [
      "water",
      null
    ],
    "geracao": 8,
    "altura": 19,
    "peso": 452,
    "cor": "blue"
  },
  {
    "id": 819,
    "nome": "skwovet",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 25,
    "cor": "brown"
  },
  {
    "id": 820,
    "nome": "greedent",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 8,
    "altura": 6,
    "peso": 60,
    "cor": "brown"
  },
  {
    "id": 821,
    "nome": "rookidee",
    "tipos": [
      "flying",
      null
    ],
    "geracao": 8,
    "altura": 2,
    "peso": 18,
    "cor": "blue"
  },
  {
    "id": 822,
    "nome": "corvisquire",
    "tipos": [
      "flying",
      null
    ],
    "geracao": 8,
    "altura": 8,
    "peso": 160,
    "cor": "blue"
  },
  {
    "id": 823,
    "nome": "corviknight",
    "tipos": [
      "flying",
      "steel"
    ],
    "geracao": 8,
    "altura": 22,
    "peso": 750,
    "cor": "purple"
  },
  {
    "id": 824,
    "nome": "blipbug",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 80,
    "cor": "blue"
  },
  {
    "id": 825,
    "nome": "dottler",
    "tipos": [
      "bug",
      "psychic"
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 195,
    "cor": "yellow"
  },
  {
    "id": 826,
    "nome": "orbeetle",
    "tipos": [
      "bug",
      "psychic"
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 408,
    "cor": "red"
  },
  {
    "id": 827,
    "nome": "nickit",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 8,
    "altura": 6,
    "peso": 89,
    "cor": "brown"
  },
  {
    "id": 828,
    "nome": "thievul",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 8,
    "altura": 12,
    "peso": 199,
    "cor": "brown"
  },
  {
    "id": 829,
    "nome": "gossifleur",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 22,
    "cor": "green"
  },
  {
    "id": 830,
    "nome": "eldegoss",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 8,
    "altura": 5,
    "peso": 25,
    "cor": "green"
  },
  {
    "id": 831,
    "nome": "wooloo",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 8,
    "altura": 6,
    "peso": 60,
    "cor": "white"
  },
  {
    "id": 832,
    "nome": "dubwool",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 8,
    "altura": 13,
    "peso": 430,
    "cor": "white"
  },
  {
    "id": 833,
    "nome": "chewtle",
    "tipos": [
      "water",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 85,
    "cor": "green"
  },
  {
    "id": 834,
    "nome": "drednaw",
    "tipos": [
      "water",
      "rock"
    ],
    "geracao": 8,
    "altura": 10,
    "peso": 1155,
    "cor": "green"
  },
  {
    "id": 835,
    "nome": "yamper",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 135,
    "cor": "yellow"
  },
  {
    "id": 836,
    "nome": "boltund",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 8,
    "altura": 10,
    "peso": 340,
    "cor": "yellow"
  },
  {
    "id": 837,
    "nome": "rolycoly",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 120,
    "cor": "black"
  },
  {
    "id": 838,
    "nome": "carkol",
    "tipos": [
      "rock",
      "fire"
    ],
    "geracao": 8,
    "altura": 11,
    "peso": 780,
    "cor": "black"
  },
  {
    "id": 839,
    "nome": "coalossal",
    "tipos": [
      "rock",
      "fire"
    ],
    "geracao": 8,
    "altura": 28,
    "peso": 3105,
    "cor": "black"
  },
  {
    "id": 840,
    "nome": "applin",
    "tipos": [
      "grass",
      "dragon"
    ],
    "geracao": 8,
    "altura": 2,
    "peso": 5,
    "cor": "green"
  },
  {
    "id": 841,
    "nome": "flapple",
    "tipos": [
      "grass",
      "dragon"
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 10,
    "cor": "green"
  },
  {
    "id": 842,
    "nome": "appletun",
    "tipos": [
      "grass",
      "dragon"
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 130,
    "cor": "green"
  },
  {
    "id": 843,
    "nome": "silicobra",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 8,
    "altura": 22,
    "peso": 76,
    "cor": "green"
  },
  {
    "id": 844,
    "nome": "sandaconda",
    "tipos": [
      "ground",
      null
    ],
    "geracao": 8,
    "altura": 38,
    "peso": 655,
    "cor": "green"
  },
  {
    "id": 845,
    "nome": "cramorant",
    "tipos": [
      "flying",
      "water"
    ],
    "geracao": 8,
    "altura": 8,
    "peso": 180,
    "cor": "blue"
  },
  {
    "id": 846,
    "nome": "arrokuda",
    "tipos": [
      "water",
      null
    ],
    "geracao": 8,
    "altura": 5,
    "peso": 10,
    "cor": "brown"
  },
  {
    "id": 847,
    "nome": "barraskewda",
    "tipos": [
      "water",
      null
    ],
    "geracao": 8,
    "altura": 13,
    "peso": 300,
    "cor": "brown"
  },
  {
    "id": 848,
    "nome": "toxel",
    "tipos": [
      "electric",
      "poison"
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 110,
    "cor": "purple"
  },
  {
    "id": 849,
    "nome": "toxtricity-amped",
    "tipos": [
      "electric",
      "poison"
    ],
    "geracao": 8,
    "altura": 16,
    "peso": 400,
    "cor": "purple"
  },
  {
    "id": 850,
    "nome": "sizzlipede",
    "tipos": [
      "fire",
      "bug"
    ],
    "geracao": 8,
    "altura": 7,
    "peso": 10,
    "cor": "red"
  },
  {
    "id": 851,
    "nome": "centiskorch",
    "tipos": [
      "fire",
      "bug"
    ],
    "geracao": 8,
    "altura": 30,
    "peso": 1200,
    "cor": "red"
  },
  {
    "id": 852,
    "nome": "clobbopus",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 8,
    "altura": 6,
    "peso": 40,
    "cor": "brown"
  },
  {
    "id": 853,
    "nome": "grapploct",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 8,
    "altura": 16,
    "peso": 390,
    "cor": "blue"
  },
  {
    "id": 854,
    "nome": "sinistea",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 8,
    "altura": 1,
    "peso": 2,
    "cor": "purple"
  },
  {
    "id": 855,
    "nome": "polteageist",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 8,
    "altura": 2,
    "peso": 4,
    "cor": "purple"
  },
  {
    "id": 856,
    "nome": "hatenna",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 34,
    "cor": "pink"
  },
  {
    "id": 857,
    "nome": "hattrem",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 8,
    "altura": 6,
    "peso": 48,
    "cor": "pink"
  },
  {
    "id": 858,
    "nome": "hatterene",
    "tipos": [
      "psychic",
      "fairy"
    ],
    "geracao": 8,
    "altura": 21,
    "peso": 51,
    "cor": "pink"
  },
  {
    "id": 859,
    "nome": "impidimp",
    "tipos": [
      "dark",
      "fairy"
    ],
    "geracao": 8,
    "altura": 4,
    "peso": 55,
    "cor": "pink"
  },
  {
    "id": 860,
    "nome": "morgrem",
    "tipos": [
      "dark",
      "fairy"
    ],
    "geracao": 8,
    "altura": 8,
    "peso": 125,
    "cor": "pink"
  },
  {
    "id": 861,
    "nome": "grimmsnarl",
    "tipos": [
      "dark",
      "fairy"
    ],
    "geracao": 8,
    "altura": 15,
    "peso": 610,
    "cor": "purple"
  },
  {
    "id": 862,
    "nome": "obstagoon",
    "tipos": [
      "dark",
      "normal"
    ],
    "geracao": 8,
    "altura": 16,
    "peso": 460,
    "cor": "gray"
  },
  {
    "id": 863,
    "nome": "perrserker",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 8,
    "altura": 8,
    "peso": 280,
    "cor": "brown"
  },
  {
    "id": 864,
    "nome": "cursola",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 8,
    "altura": 10,
    "peso": 4,
    "cor": "white"
  },
  {
    "id": 865,
    "nome": "sirfetchd",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 8,
    "altura": 8,
    "peso": 1170,
    "cor": "white"
  },
  {
    "id": 866,
    "nome": "mr-rime",
    "tipos": [
      "ice",
      "psychic"
    ],
    "geracao": 8,
    "altura": 15,
    "peso": 582,
    "cor": "purple"
  },
  {
    "id": 867,
    "nome": "runerigus",
    "tipos": [
      "ground",
      "ghost"
    ],
    "geracao": 8,
    "altura": 16,
    "peso": 666,
    "cor": "gray"
  },
  {
    "id": 868,
    "nome": "milcery",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 8,
    "altura": 2,
    "peso": 3,
    "cor": "white"
  },
  {
    "id": 869,
    "nome": "alcremie",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 5,
    "cor": "white"
  },
  {
    "id": 870,
    "nome": "falinks",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 8,
    "altura": 30,
    "peso": 620,
    "cor": "yellow"
  },
  {
    "id": 871,
    "nome": "pincurchin",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 10,
    "cor": "purple"
  },
  {
    "id": 872,
    "nome": "snom",
    "tipos": [
      "ice",
      "bug"
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 38,
    "cor": "white"
  },
  {
    "id": 873,
    "nome": "frosmoth",
    "tipos": [
      "ice",
      "bug"
    ],
    "geracao": 8,
    "altura": 13,
    "peso": 420,
    "cor": "white"
  },
  {
    "id": 874,
    "nome": "stonjourner",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 8,
    "altura": 25,
    "peso": 5200,
    "cor": "gray"
  },
  {
    "id": 875,
    "nome": "eiscue-ice",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 8,
    "altura": 14,
    "peso": 890,
    "cor": "blue"
  },
  {
    "id": 876,
    "nome": "indeedee-male",
    "tipos": [
      "psychic",
      "normal"
    ],
    "geracao": 8,
    "altura": 9,
    "peso": 280,
    "cor": "purple"
  },
  {
    "id": 877,
    "nome": "morpeko-full-belly",
    "tipos": [
      "electric",
      "dark"
    ],
    "geracao": 8,
    "altura": 3,
    "peso": 30,
    "cor": "yellow"
  },
  {
    "id": 878,
    "nome": "cufant",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 8,
    "altura": 12,
    "peso": 1000,
    "cor": "yellow"
  },
  {
    "id": 879,
    "nome": "copperajah",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 8,
    "altura": 30,
    "peso": 6500,
    "cor": "green"
  },
  {
    "id": 880,
    "nome": "dracozolt",
    "tipos": [
      "electric",
      "dragon"
    ],
    "geracao": 8,
    "altura": 18,
    "peso": 1900,
    "cor": "green"
  },
  {
    "id": 881,
    "nome": "arctozolt",
    "tipos": [
      "electric",
      "ice"
    ],
    "geracao": 8,
    "altura": 23,
    "peso": 1500,
    "cor": "blue"
  },
  {
    "id": 882,
    "nome": "dracovish",
    "tipos": [
      "water",
      "dragon"
    ],
    "geracao": 8,
    "altura": 23,
    "peso": 2150,
    "cor": "green"
  },
  {
    "id": 883,
    "nome": "arctovish",
    "tipos": [
      "water",
      "ice"
    ],
    "geracao": 8,
    "altura": 20,
    "peso": 1750,
    "cor": "blue"
  },
  {
    "id": 884,
    "nome": "duraludon",
    "tipos": [
      "steel",
      "dragon"
    ],
    "geracao": 8,
    "altura": 18,
    "peso": 400,
    "cor": "white"
  },
  {
    "id": 885,
    "nome": "dreepy",
    "tipos": [
      "dragon",
      "ghost"
    ],
    "geracao": 8,
    "altura": 5,
    "peso": 20,
    "cor": "green"
  },
  {
    "id": 886,
    "nome": "drakloak",
    "tipos": [
      "dragon",
      "ghost"
    ],
    "geracao": 8,
    "altura": 14,
    "peso": 110,
    "cor": "green"
  },
  {
    "id": 887,
    "nome": "dragapult",
    "tipos": [
      "dragon",
      "ghost"
    ],
    "geracao": 8,
    "altura": 30,
    "peso": 500,
    "cor": "green"
  },
  {
    "id": 888,
    "nome": "zacian",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 8,
    "altura": 28,
    "peso": 1100,
    "cor": "blue"
  },
  {
    "id": 889,
    "nome": "zamazenta",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 8,
    "altura": 29,
    "peso": 2100,
    "cor": "red"
  },
  {
    "id": 890,
    "nome": "eternatus",
    "tipos": [
      "poison",
      "dragon"
    ],
    "geracao": 8,
    "altura": 200,
    "peso": 9500,
    "cor": "purple"
  },
  {
    "id": 891,
    "nome": "kubfu",
    "tipos": [
      "fighting",
      null
    ],
    "geracao": 8,
    "altura": 6,
    "peso": 120,
    "cor": "gray"
  },
  {
    "id": 892,
    "nome": "urshifu-single-strike",
    "tipos": [
      "fighting",
      "dark"
    ],
    "geracao": 8,
    "altura": 19,
    "peso": 1050,
    "cor": "gray"
  },
  {
    "id": 893,
    "nome": "zarude",
    "tipos": [
      "dark",
      "grass"
    ],
    "geracao": 8,
    "altura": 18,
    "peso": 700,
    "cor": "green"
  },
  {
    "id": 894,
    "nome": "regieleki",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 8,
    "altura": 12,
    "peso": 1450,
    "cor": "yellow"
  },
  {
    "id": 895,
    "nome": "regidrago",
    "tipos": [
      "dragon",
      null
    ],
    "geracao": 8,
    "altura": 21,
    "peso": 2000,
    "cor": "green"
  },
  {
    "id": 896,
    "nome": "glastrier",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 8,
    "altura": 22,
    "peso": 8000,
    "cor": "white"
  },
  {
    "id": 897,
    "nome": "spectrier",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 8,
    "altura": 20,
    "peso": 445,
    "cor": "black"
  },
  {
    "id": 898,
    "nome": "calyrex",
    "tipos": [
      "psychic",
      "grass"
    ],
    "geracao": 8,
    "altura": 11,
    "peso": 77,
    "cor": "green"
  },
  {
    "id": 899,
    "nome": "wyrdeer",
    "tipos": [
      "normal",
      "psychic"
    ],
    "geracao": 8,
    "altura": 18,
    "peso": 951,
    "cor": "gray"
  },
  {
    "id": 900,
    "nome": "kleavor",
    "tipos": [
      "bug",
      "rock"
    ],
    "geracao": 8,
    "altura": 18,
    "peso": 890,
    "cor": "brown"
  },
  {
    "id": 901,
    "nome": "ursaluna",
    "tipos": [
      "ground",
      "normal"
    ],
    "geracao": 8,
    "altura": 24,
    "peso": 2900,
    "cor": "brown"
  },
  {
    "id": 902,
    "nome": "basculegion-male",
    "tipos": [
      "water",
      "ghost"
    ],
    "geracao": 8,
    "altura": 30,
    "peso": 1100,
    "cor": "green"
  },
  {
    "id": 903,
    "nome": "sneasler",
    "tipos": [
      "fighting",
      "poison"
    ],
    "geracao": 8,
    "altura": 13,
    "peso": 430,
    "cor": "gray"
  },
  {
    "id": 904,
    "nome": "overqwil",
    "tipos": [
      "dark",
      "poison"
    ],
    "geracao": 8,
    "altura": 25,
    "peso": 605,
    "cor": "black"
  },
  {
    "id": 905,
    "nome": "enamorus-incarnate",
    "tipos": [
      "fairy",
      "flying"
    ],
    "geracao": 8,
    "altura": 16,
    "peso": 480,
    "cor": "pink"
  },
  {
    "id": 906,
    "nome": "sprigatito",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 41,
    "cor": "green"
  },
  {
    "id": 907,
    "nome": "floragato",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 9,
    "altura": 9,
    "peso": 122,
    "cor": "green"
  },
  {
    "id": 908,
    "nome": "meowscarada",
    "tipos": [
      "grass",
      "dark"
    ],
    "geracao": 9,
    "altura": 15,
    "peso": 312,
    "cor": "green"
  },
  {
    "id": 909,
    "nome": "fuecoco",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 98,
    "cor": "red"
  },
  {
    "id": 910,
    "nome": "crocalor",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 9,
    "altura": 10,
    "peso": 307,
    "cor": "red"
  },
  {
    "id": 911,
    "nome": "skeledirge",
    "tipos": [
      "fire",
      "ghost"
    ],
    "geracao": 9,
    "altura": 16,
    "peso": 3265,
    "cor": "red"
  },
  {
    "id": 912,
    "nome": "quaxly",
    "tipos": [
      "water",
      null
    ],
    "geracao": 9,
    "altura": 5,
    "peso": 61,
    "cor": "white"
  },
  {
    "id": 913,
    "nome": "quaxwell",
    "tipos": [
      "water",
      null
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 215,
    "cor": "blue"
  },
  {
    "id": 914,
    "nome": "quaquaval",
    "tipos": [
      "water",
      "fighting"
    ],
    "geracao": 9,
    "altura": 18,
    "peso": 619,
    "cor": "blue"
  },
  {
    "id": 915,
    "nome": "lechonk",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 9,
    "altura": 5,
    "peso": 102,
    "cor": "gray"
  },
  {
    "id": 916,
    "nome": "oinkologne-male",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 9,
    "altura": 10,
    "peso": 1200,
    "cor": "gray"
  },
  {
    "id": 917,
    "nome": "tarountula",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 40,
    "cor": "white"
  },
  {
    "id": 918,
    "nome": "spidops",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 9,
    "altura": 10,
    "peso": 165,
    "cor": "green"
  },
  {
    "id": 919,
    "nome": "nymble",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 9,
    "altura": 2,
    "peso": 10,
    "cor": "gray"
  },
  {
    "id": 920,
    "nome": "lokix",
    "tipos": [
      "bug",
      "dark"
    ],
    "geracao": 9,
    "altura": 10,
    "peso": 175,
    "cor": "gray"
  },
  {
    "id": 921,
    "nome": "pawmi",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 25,
    "cor": "yellow"
  },
  {
    "id": 922,
    "nome": "pawmo",
    "tipos": [
      "electric",
      "fighting"
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 65,
    "cor": "yellow"
  },
  {
    "id": 923,
    "nome": "pawmot",
    "tipos": [
      "electric",
      "fighting"
    ],
    "geracao": 9,
    "altura": 9,
    "peso": 410,
    "cor": "yellow"
  },
  {
    "id": 924,
    "nome": "tandemaus",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 18,
    "cor": "white"
  },
  {
    "id": 925,
    "nome": "maushold-family-of-four",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 28,
    "cor": "white"
  },
  {
    "id": 926,
    "nome": "fidough",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 109,
    "cor": "yellow"
  },
  {
    "id": 927,
    "nome": "dachsbun",
    "tipos": [
      "fairy",
      null
    ],
    "geracao": 9,
    "altura": 5,
    "peso": 149,
    "cor": "brown"
  },
  {
    "id": 928,
    "nome": "smoliv",
    "tipos": [
      "grass",
      "normal"
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 65,
    "cor": "green"
  },
  {
    "id": 929,
    "nome": "dolliv",
    "tipos": [
      "grass",
      "normal"
    ],
    "geracao": 9,
    "altura": 6,
    "peso": 119,
    "cor": "green"
  },
  {
    "id": 930,
    "nome": "arboliva",
    "tipos": [
      "grass",
      "normal"
    ],
    "geracao": 9,
    "altura": 14,
    "peso": 482,
    "cor": "green"
  },
  {
    "id": 931,
    "nome": "squawkabilly-green-plumage",
    "tipos": [
      "normal",
      "flying"
    ],
    "geracao": 9,
    "altura": 6,
    "peso": 24,
    "cor": "green"
  },
  {
    "id": 932,
    "nome": "nacli",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 160,
    "cor": "brown"
  },
  {
    "id": 933,
    "nome": "naclstack",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 9,
    "altura": 6,
    "peso": 1050,
    "cor": "brown"
  },
  {
    "id": 934,
    "nome": "garganacl",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 9,
    "altura": 23,
    "peso": 2400,
    "cor": "brown"
  },
  {
    "id": 935,
    "nome": "charcadet",
    "tipos": [
      "fire",
      null
    ],
    "geracao": 9,
    "altura": 6,
    "peso": 105,
    "cor": "red"
  },
  {
    "id": 936,
    "nome": "armarouge",
    "tipos": [
      "fire",
      "psychic"
    ],
    "geracao": 9,
    "altura": 15,
    "peso": 850,
    "cor": "red"
  },
  {
    "id": 937,
    "nome": "ceruledge",
    "tipos": [
      "fire",
      "ghost"
    ],
    "geracao": 9,
    "altura": 16,
    "peso": 620,
    "cor": "blue"
  },
  {
    "id": 938,
    "nome": "tadbulb",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 4,
    "cor": "yellow"
  },
  {
    "id": 939,
    "nome": "bellibolt",
    "tipos": [
      "electric",
      null
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 1130,
    "cor": "green"
  },
  {
    "id": 940,
    "nome": "wattrel",
    "tipos": [
      "electric",
      "flying"
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 36,
    "cor": "black"
  },
  {
    "id": 941,
    "nome": "kilowattrel",
    "tipos": [
      "electric",
      "flying"
    ],
    "geracao": 9,
    "altura": 14,
    "peso": 386,
    "cor": "yellow"
  },
  {
    "id": 942,
    "nome": "maschiff",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 9,
    "altura": 5,
    "peso": 160,
    "cor": "brown"
  },
  {
    "id": 943,
    "nome": "mabosstiff",
    "tipos": [
      "dark",
      null
    ],
    "geracao": 9,
    "altura": 11,
    "peso": 610,
    "cor": "gray"
  },
  {
    "id": 944,
    "nome": "shroodle",
    "tipos": [
      "poison",
      "normal"
    ],
    "geracao": 9,
    "altura": 2,
    "peso": 7,
    "cor": "gray"
  },
  {
    "id": 945,
    "nome": "grafaiai",
    "tipos": [
      "poison",
      "normal"
    ],
    "geracao": 9,
    "altura": 7,
    "peso": 272,
    "cor": "gray"
  },
  {
    "id": 946,
    "nome": "bramblin",
    "tipos": [
      "grass",
      "ghost"
    ],
    "geracao": 9,
    "altura": 6,
    "peso": 6,
    "cor": "brown"
  },
  {
    "id": 947,
    "nome": "brambleghast",
    "tipos": [
      "grass",
      "ghost"
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 60,
    "cor": "brown"
  },
  {
    "id": 948,
    "nome": "toedscool",
    "tipos": [
      "ground",
      "grass"
    ],
    "geracao": 9,
    "altura": 9,
    "peso": 330,
    "cor": "yellow"
  },
  {
    "id": 949,
    "nome": "toedscruel",
    "tipos": [
      "ground",
      "grass"
    ],
    "geracao": 9,
    "altura": 19,
    "peso": 580,
    "cor": "black"
  },
  {
    "id": 950,
    "nome": "klawf",
    "tipos": [
      "rock",
      null
    ],
    "geracao": 9,
    "altura": 13,
    "peso": 790,
    "cor": "red"
  },
  {
    "id": 951,
    "nome": "capsakid",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 30,
    "cor": "green"
  },
  {
    "id": 952,
    "nome": "scovillain",
    "tipos": [
      "grass",
      "fire"
    ],
    "geracao": 9,
    "altura": 9,
    "peso": 150,
    "cor": "green"
  },
  {
    "id": 953,
    "nome": "rellor",
    "tipos": [
      "bug",
      null
    ],
    "geracao": 9,
    "altura": 2,
    "peso": 10,
    "cor": "brown"
  },
  {
    "id": 954,
    "nome": "rabsca",
    "tipos": [
      "bug",
      "psychic"
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 35,
    "cor": "green"
  },
  {
    "id": 955,
    "nome": "flittle",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 9,
    "altura": 2,
    "peso": 15,
    "cor": "yellow"
  },
  {
    "id": 956,
    "nome": "espathra",
    "tipos": [
      "psychic",
      null
    ],
    "geracao": 9,
    "altura": 19,
    "peso": 900,
    "cor": "yellow"
  },
  {
    "id": 957,
    "nome": "tinkatink",
    "tipos": [
      "fairy",
      "steel"
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 89,
    "cor": "pink"
  },
  {
    "id": 958,
    "nome": "tinkatuff",
    "tipos": [
      "fairy",
      "steel"
    ],
    "geracao": 9,
    "altura": 7,
    "peso": 591,
    "cor": "pink"
  },
  {
    "id": 959,
    "nome": "tinkaton",
    "tipos": [
      "fairy",
      "steel"
    ],
    "geracao": 9,
    "altura": 7,
    "peso": 1128,
    "cor": "pink"
  },
  {
    "id": 960,
    "nome": "wiglett",
    "tipos": [
      "water",
      null
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 18,
    "cor": "white"
  },
  {
    "id": 961,
    "nome": "wugtrio",
    "tipos": [
      "water",
      null
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 54,
    "cor": "red"
  },
  {
    "id": 962,
    "nome": "bombirdier",
    "tipos": [
      "flying",
      "dark"
    ],
    "geracao": 9,
    "altura": 15,
    "peso": 429,
    "cor": "white"
  },
  {
    "id": 963,
    "nome": "finizen",
    "tipos": [
      "water",
      null
    ],
    "geracao": 9,
    "altura": 13,
    "peso": 602,
    "cor": "blue"
  },
  {
    "id": 964,
    "nome": "palafin-zero",
    "tipos": [
      "water",
      null
    ],
    "geracao": 9,
    "altura": 13,
    "peso": 602,
    "cor": "blue"
  },
  {
    "id": 965,
    "nome": "varoom",
    "tipos": [
      "steel",
      "poison"
    ],
    "geracao": 9,
    "altura": 10,
    "peso": 350,
    "cor": "gray"
  },
  {
    "id": 966,
    "nome": "revavroom",
    "tipos": [
      "steel",
      "poison"
    ],
    "geracao": 9,
    "altura": 18,
    "peso": 1200,
    "cor": "gray"
  },
  {
    "id": 967,
    "nome": "cyclizar",
    "tipos": [
      "dragon",
      "normal"
    ],
    "geracao": 9,
    "altura": 16,
    "peso": 630,
    "cor": "green"
  },
  {
    "id": 968,
    "nome": "orthworm",
    "tipos": [
      "steel",
      null
    ],
    "geracao": 9,
    "altura": 25,
    "peso": 3100,
    "cor": "pink"
  },
  {
    "id": 969,
    "nome": "glimmet",
    "tipos": [
      "rock",
      "poison"
    ],
    "geracao": 9,
    "altura": 7,
    "peso": 80,
    "cor": "blue"
  },
  {
    "id": 970,
    "nome": "glimmora",
    "tipos": [
      "rock",
      "poison"
    ],
    "geracao": 9,
    "altura": 15,
    "peso": 450,
    "cor": "blue"
  },
  {
    "id": 971,
    "nome": "greavard",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 9,
    "altura": 6,
    "peso": 350,
    "cor": "white"
  },
  {
    "id": 972,
    "nome": "houndstone",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 9,
    "altura": 20,
    "peso": 150,
    "cor": "white"
  },
  {
    "id": 973,
    "nome": "flamigo",
    "tipos": [
      "flying",
      "fighting"
    ],
    "geracao": 9,
    "altura": 16,
    "peso": 370,
    "cor": "pink"
  },
  {
    "id": 974,
    "nome": "cetoddle",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 450,
    "cor": "white"
  },
  {
    "id": 975,
    "nome": "cetitan",
    "tipos": [
      "ice",
      null
    ],
    "geracao": 9,
    "altura": 45,
    "peso": 7000,
    "cor": "white"
  },
  {
    "id": 976,
    "nome": "veluza",
    "tipos": [
      "water",
      "psychic"
    ],
    "geracao": 9,
    "altura": 25,
    "peso": 900,
    "cor": "gray"
  },
  {
    "id": 977,
    "nome": "dondozo",
    "tipos": [
      "water",
      null
    ],
    "geracao": 9,
    "altura": 120,
    "peso": 2200,
    "cor": "blue"
  },
  {
    "id": 978,
    "nome": "tatsugiri-curly",
    "tipos": [
      "dragon",
      "water"
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 80,
    "cor": "pink"
  },
  {
    "id": 979,
    "nome": "annihilape",
    "tipos": [
      "fighting",
      "ghost"
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 560,
    "cor": "gray"
  },
  {
    "id": 980,
    "nome": "clodsire",
    "tipos": [
      "poison",
      "ground"
    ],
    "geracao": 9,
    "altura": 18,
    "peso": 2230,
    "cor": "brown"
  },
  {
    "id": 981,
    "nome": "farigiraf",
    "tipos": [
      "normal",
      "psychic"
    ],
    "geracao": 9,
    "altura": 32,
    "peso": 1600,
    "cor": "brown"
  },
  {
    "id": 982,
    "nome": "dudunsparce-two-segment",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 9,
    "altura": 36,
    "peso": 392,
    "cor": "yellow"
  },
  {
    "id": 983,
    "nome": "kingambit",
    "tipos": [
      "dark",
      "steel"
    ],
    "geracao": 9,
    "altura": 20,
    "peso": 1200,
    "cor": "black"
  },
  {
    "id": 984,
    "nome": "great-tusk",
    "tipos": [
      "ground",
      "fighting"
    ],
    "geracao": 9,
    "altura": 22,
    "peso": 3200,
    "cor": "purple"
  },
  {
    "id": 985,
    "nome": "scream-tail",
    "tipos": [
      "fairy",
      "psychic"
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 80,
    "cor": "pink"
  },
  {
    "id": 986,
    "nome": "brute-bonnet",
    "tipos": [
      "grass",
      "dark"
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 210,
    "cor": "gray"
  },
  {
    "id": 987,
    "nome": "flutter-mane",
    "tipos": [
      "ghost",
      "fairy"
    ],
    "geracao": 9,
    "altura": 14,
    "peso": 40,
    "cor": "gray"
  },
  {
    "id": 988,
    "nome": "slither-wing",
    "tipos": [
      "bug",
      "fighting"
    ],
    "geracao": 9,
    "altura": 32,
    "peso": 920,
    "cor": "red"
  },
  {
    "id": 989,
    "nome": "sandy-shocks",
    "tipos": [
      "electric",
      "ground"
    ],
    "geracao": 9,
    "altura": 23,
    "peso": 600,
    "cor": "gray"
  },
  {
    "id": 990,
    "nome": "iron-treads",
    "tipos": [
      "ground",
      "steel"
    ],
    "geracao": 9,
    "altura": 9,
    "peso": 2400,
    "cor": "gray"
  },
  {
    "id": 991,
    "nome": "iron-bundle",
    "tipos": [
      "ice",
      "water"
    ],
    "geracao": 9,
    "altura": 6,
    "peso": 110,
    "cor": "red"
  },
  {
    "id": 992,
    "nome": "iron-hands",
    "tipos": [
      "fighting",
      "electric"
    ],
    "geracao": 9,
    "altura": 18,
    "peso": 3807,
    "cor": "gray"
  },
  {
    "id": 993,
    "nome": "iron-jugulis",
    "tipos": [
      "dark",
      "flying"
    ],
    "geracao": 9,
    "altura": 13,
    "peso": 1110,
    "cor": "blue"
  },
  {
    "id": 994,
    "nome": "iron-moth",
    "tipos": [
      "fire",
      "poison"
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 360,
    "cor": "yellow"
  },
  {
    "id": 995,
    "nome": "iron-thorns",
    "tipos": [
      "rock",
      "electric"
    ],
    "geracao": 9,
    "altura": 16,
    "peso": 3030,
    "cor": "green"
  },
  {
    "id": 996,
    "nome": "frigibax",
    "tipos": [
      "dragon",
      "ice"
    ],
    "geracao": 9,
    "altura": 5,
    "peso": 170,
    "cor": "gray"
  },
  {
    "id": 997,
    "nome": "arctibax",
    "tipos": [
      "dragon",
      "ice"
    ],
    "geracao": 9,
    "altura": 8,
    "peso": 300,
    "cor": "gray"
  },
  {
    "id": 998,
    "nome": "baxcalibur",
    "tipos": [
      "dragon",
      "ice"
    ],
    "geracao": 9,
    "altura": 21,
    "peso": 2100,
    "cor": "gray"
  },
  {
    "id": 999,
    "nome": "gimmighoul",
    "tipos": [
      "ghost",
      null
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 50,
    "cor": "brown"
  },
  {
    "id": 1000,
    "nome": "gholdengo",
    "tipos": [
      "steel",
      "ghost"
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 300,
    "cor": "yellow"
  },
  {
    "id": 1001,
    "nome": "wo-chien",
    "tipos": [
      "dark",
      "grass"
    ],
    "geracao": 9,
    "altura": 15,
    "peso": 742,
    "cor": "brown"
  },
  {
    "id": 1002,
    "nome": "chien-pao",
    "tipos": [
      "dark",
      "ice"
    ],
    "geracao": 9,
    "altura": 19,
    "peso": 1522,
    "cor": "white"
  },
  {
    "id": 1003,
    "nome": "ting-lu",
    "tipos": [
      "dark",
      "ground"
    ],
    "geracao": 9,
    "altura": 27,
    "peso": 6997,
    "cor": "brown"
  },
  {
    "id": 1004,
    "nome": "chi-yu",
    "tipos": [
      "dark",
      "fire"
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 49,
    "cor": "red"
  },
  {
    "id": 1005,
    "nome": "roaring-moon",
    "tipos": [
      "dragon",
      "dark"
    ],
    "geracao": 9,
    "altura": 20,
    "peso": 3800,
    "cor": "green"
  },
  {
    "id": 1006,
    "nome": "iron-valiant",
    "tipos": [
      "fairy",
      "fighting"
    ],
    "geracao": 9,
    "altura": 14,
    "peso": 350,
    "cor": "white"
  },
  {
    "id": 1007,
    "nome": "koraidon",
    "tipos": [
      "fighting",
      "dragon"
    ],
    "geracao": 9,
    "altura": 25,
    "peso": 3030,
    "cor": "red"
  },
  {
    "id": 1008,
    "nome": "miraidon",
    "tipos": [
      "electric",
      "dragon"
    ],
    "geracao": 9,
    "altura": 35,
    "peso": 2400,
    "cor": "blue"
  },
  {
    "id": 1009,
    "nome": "walking-wake",
    "tipos": [
      "water",
      "dragon"
    ],
    "geracao": 9,
    "altura": 35,
    "peso": 2800,
    "cor": "blue"
  },
  {
    "id": 1010,
    "nome": "iron-leaves",
    "tipos": [
      "grass",
      "psychic"
    ],
    "geracao": 9,
    "altura": 15,
    "peso": 1250,
    "cor": "green"
  },
  {
    "id": 1011,
    "nome": "dipplin",
    "tipos": [
      "grass",
      "dragon"
    ],
    "geracao": 9,
    "altura": 4,
    "peso": 44,
    "cor": "green"
  },
  {
    "id": 1012,
    "nome": "poltchageist",
    "tipos": [
      "grass",
      "ghost"
    ],
    "geracao": 9,
    "altura": 1,
    "peso": 11,
    "cor": "green"
  },
  {
    "id": 1013,
    "nome": "sinistcha",
    "tipos": [
      "grass",
      "ghost"
    ],
    "geracao": 9,
    "altura": 2,
    "peso": 22,
    "cor": "green"
  },
  {
    "id": 1014,
    "nome": "okidogi",
    "tipos": [
      "poison",
      "fighting"
    ],
    "geracao": 9,
    "altura": 18,
    "peso": 922,
    "cor": "black"
  },
  {
    "id": 1015,
    "nome": "munkidori",
    "tipos": [
      "poison",
      "psychic"
    ],
    "geracao": 9,
    "altura": 10,
    "peso": 122,
    "cor": "black"
  },
  {
    "id": 1016,
    "nome": "fezandipiti",
    "tipos": [
      "poison",
      "fairy"
    ],
    "geracao": 9,
    "altura": 14,
    "peso": 301,
    "cor": "black"
  },
  {
    "id": 1017,
    "nome": "ogerpon",
    "tipos": [
      "grass",
      null
    ],
    "geracao": 9,
    "altura": 12,
    "peso": 398,
    "cor": "green"
  },
  {
    "id": 1018,
    "nome": "archaludon",
    "tipos": [
      "steel",
      "dragon"
    ],
    "geracao": 9,
    "altura": 20,
    "peso": 600,
    "cor": "white"
  },
  {
    "id": 1019,
    "nome": "hydrapple",
    "tipos": [
      "grass",
      "dragon"
    ],
    "geracao": 9,
    "altura": 18,
    "peso": 930,
    "cor": "green"
  },
  {
    "id": 1020,
    "nome": "gouging-fire",
    "tipos": [
      "fire",
      "dragon"
    ],
    "geracao": 9,
    "altura": 35,
    "peso": 5900,
    "cor": "brown"
  },
  {
    "id": 1021,
    "nome": "raging-bolt",
    "tipos": [
      "electric",
      "dragon"
    ],
    "geracao": 9,
    "altura": 52,
    "peso": 4800,
    "cor": "yellow"
  },
  {
    "id": 1022,
    "nome": "iron-boulder",
    "tipos": [
      "rock",
      "psychic"
    ],
    "geracao": 9,
    "altura": 15,
    "peso": 1625,
    "cor": "gray"
  },
  {
    "id": 1023,
    "nome": "iron-crown",
    "tipos": [
      "steel",
      "psychic"
    ],
    "geracao": 9,
    "altura": 16,
    "peso": 1560,
    "cor": "blue"
  },
  {
    "id": 1024,
    "nome": "terapagos",
    "tipos": [
      "normal",
      null
    ],
    "geracao": 9,
    "altura": 2,
    "peso": 65,
    "cor": "blue"
  },
  {
    "id": 1025,
    "nome": "pecharunt",
    "tipos": [
      "poison",
      "ghost"
    ],
    "geracao": 9,
    "altura": 3,
    "peso": 3,
    "cor": "purple"
  }
];
