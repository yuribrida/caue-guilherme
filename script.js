var json1 = `´{
    "id":1,
    "nome": "Cauê",
    "sobrenome": "Guilherme",
    "cidade": "Sao Paulo",
    "pais": "Brasil",
    "imagem": "<img src=img/874.png>",
    "link": "https://nirvana.com"
}`

//Converter o texto STRING para JSON
var dados1 = JSON.parse(json1)

var link1 = `<a href="${dados1.link}">Visite nosso site</a>`

//FRONT-END

console.log(dados1)
