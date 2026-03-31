const exemplePersonne = [
	{
		prenom: "Toto",
		nom: "Tutu",
		age: 26,
	},

	{
		prenom: "qsdfc",
		nom: "sdfcs",
		age: 26,
	},
];
let vrai = "qsdf";

function chercherPersonneParPrenom(vrais, exemplePersonne) {
	for (let i = 0; i < exemplePersonne.length; i++) {
		if (exemplePersonne[i].prenom == vrais) {
			return exemplePersonne[i].age;
		}
	}
}
console.log(chercherPersonneParPrenom(vrai, exemplePersonne));
