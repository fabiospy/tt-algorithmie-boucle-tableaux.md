function afficherUniquementPair(tabNum) {
	let stockage = [];
	for (let i = 0; i < tabNum.length; i++) {
		if (tabNum[i] % 2 == 0) {
			stockage.push(tabNum[i]);
		}
	}
	return stockage;
}

let tab = [1, 2, 3, 4, 5, 6];

console.log(afficherUniquementPair(tab));
