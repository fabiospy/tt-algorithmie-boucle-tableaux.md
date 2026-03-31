function estDansPlage(num, min, max) {
	if (num <= max && num >= min) {
		return true;
	} else {
		return false
	}
}

console.log(estDansPlage(5, 1, 2));
