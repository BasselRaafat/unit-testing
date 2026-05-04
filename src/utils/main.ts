export function add(num1: number, num2: number) {
	return num1 + num2;
}

export function isPrime(n: number) {
	if (n <= 1) return false;
	for (let i = 2; i <= Math.sqrt(n); i++) {
		if (n % i === 0) return false;
	}
	return true;
}

export function revreseString(str: string) {
	let res = "";
	for (let i = str.length - 1; i > -1; i--) {
		res += str[i];
	}
	return res;
}

export function getCharctersCount(str: string) {
	const rec: Record<string, number> = {};
	for (let i = 0; i < str.length; i++) {
		const element = str[i];
		if (!element) continue;
		if (element in rec && typeof rec[element] === "number") {
			rec[element]++;
		} else {
			rec[element] = 1;
		}
	}
	return rec;
}

export function formatDate(date: Date) {
	return date.toISOString().split("T")[0];
}

export function isValidPassword(password: string): true {
	if (typeof password !== "string") {
		throw new Error("Password must be a string");
	}

	if (password.length < 8) {
		throw new Error("Too short (min 8 characters)");
	}

	if (!/[A-Z]/.test(password)) {
		throw new Error("Must contain an uppercase letter");
	}

	if (!/[0-9]/.test(password)) {
		throw new Error("Must contain a number");
	}

	if (!/[!@#$%^&*(),.?":{}|<>_\-\\[\]/`~+=;]/.test(password)) {
		throw new Error("Must contain a special character");
	}
	return true;
}

export function maskCardNumber(cardNumber: string): string {
	const digits = cardNumber.replace(/\D/g, "");
	if (cardNumber.length != 14)
		throw new Error("Card number mucst have 14 numbers");

	const last4 = digits.slice(-4);
	const masked = "*".repeat(digits.length - 4);

	return masked + last4;
}
export function range(start: number, end: number, step = 1) {
	if (step === 0) throw new Error("Step must not be zero");
	if (start > end && step > 0)
		throw new Error("Step should be < 0, when start > end");
	if (start < end && step < 0)
		throw new Error("Step should be > 0, when start < end");
	const res: number[] = [];
	if (step > 0)
		for (let i = start; i < end; i += step) {
			res.push(i);
		}
	else
		for (let i = start; i > end; i += step) {
			res.push(i);
		}

	return res;
}

// export function deepEqual(obj1: any, obj2: any): boolean {
// 	if (typeof obj1 === "object" && typeof obj2 === "object") {
// 		const obj1Entries = Object.keys(obj1);
// 		const obj2Entires = Object.keys(obj2);
// 		if (obj1Entries.length !== obj2Entires.length) return false;
// 		for (let i = 0; i < obj1Entries.length; i++) {
//             const key = obj1Entries[i]
//             if(typeof obj1[key]==="o")
//         }
// 	}
// 	if (obj1 === obj2) return true;
// 	return false;
// }
