import {
	add,
	formatDate,
	getCharctersCount,
	isPrime,
	revreseString,
	isValidPassword,
	maskCardNumber,
	range,
} from "../../src/utils/main";

describe("add", () => {
	it("adds two positive numbers", () => {
		expect(add(2, 3)).toBe(5);
	});

	it("adds negative numbers", () => {
		expect(add(-2, -3)).toBe(-5);
	});

	it("adds mixed numbers", () => {
		expect(add(-2, 3)).toBe(1);
	});
});

describe("isPrime", () => {
	it("returns true for prime numbers", () => {
		expect(isPrime(2)).toBe(true);
		expect(isPrime(3)).toBe(true);
		expect(isPrime(7)).toBe(true);
	});

	it("returns false for non-prime numbers", () => {
		expect(isPrime(4)).toBe(false);
		expect(isPrime(9)).toBe(false);
		expect(isPrime(15)).toBe(false);
	});

	it("handles edge cases", () => {
		expect(isPrime(0)).toBe(false);
		expect(isPrime(1)).toBe(false);
	});
});

describe("revreseString", () => {
	it("reverses a normal string", () => {
		expect(revreseString("hello")).toBe("olleh");
	});

	it("handles empty string", () => {
		expect(revreseString("")).toBe("");
	});

	it("handles single character", () => {
		expect(revreseString("a")).toBe("a");
	});
});

describe("getCharctersCount", () => {
	it("counts characters correctly", () => {
		expect(getCharctersCount("aab")).toEqual({ a: 2, b: 1 });
	});

	it("handles empty string", () => {
		expect(getCharctersCount("")).toEqual({});
	});

	it("is case sensitive", () => {
		expect(getCharctersCount("aA")).toEqual({ a: 1, A: 1 });
	});
});

describe("formatDate", () => {
	it("formats date to YYYY-MM-DD", () => {
		const date = new Date("2024-05-01T10:20:30Z");
		expect(formatDate(date)).toBe("2024-05-01");
	});
});
describe("Password Validation", () => {
	test("Valid password should pass", () => {
		const password = "1234567B!";
		expect(() => isValidPassword(password)).not.toThrow();
		expect(isValidPassword(password)).toBe(true);
	});

	test("Password too short", () => {
		expect(() => isValidPassword("12345B!")).toThrow(
			"Too short (min 8 characters)",
		);
	});

	test("No uppercase character", () => {
		expect(() => isValidPassword("12345678b!")).toThrow(
			"Must contain an uppercase letter",
		);
	});

	test("No number", () => {
		expect(() => isValidPassword("BasselRaafat!")).toThrow(
			"Must contain a number",
		);
	});

	test("No special character", () => {
		expect(() => isValidPassword("12345678B")).toThrow(
			"Must contain a special character",
		);
	});

	test("Wrong data type", () => {
		// @ts-expect-error testing invalid input
		expect(() => isValidPassword(12345678)).toThrow(
			"Password must be a string",
		);
	});

	test("Exactly 8 chars (valid)", () => {
		expect(() => isValidPassword("123456B!")).not.toThrow();
	});
});

describe("Mask Card", () => {
	test("throws when the arguament less than 14", () => {
		expect(() => maskCardNumber("1234")).toThrow(
			"Card number mucst have 14 numbers",
		);
	});
	test("throws when the arguament bigger than 14", () => {
		expect(() => maskCardNumber("123456789098765")).toThrow(
			"Card number mucst have 14 numbers",
		);
	});
	test("mask all card number except the last 4", () => {
		const cardMask = maskCardNumber("12345678909876");
		expect(cardMask).toBe("**********9876");
	});
});

describe("range()", () => {
	test("generates range from 0 to 5 with default step", () => {
		expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
	});

	test("generates range with custom step", () => {
		expect(range(1, 10, 2)).toEqual([1, 3, 5, 7, 9]);
	});

	test("returns empty array when start equals end", () => {
		expect(range(5, 5)).toEqual([]);
	});

	test("generates descending range", () => {
		expect(range(5, 0, -1)).toEqual([5, 4, 3, 2, 1]);
	});

	test("supports custom negative step", () => {
		expect(range(10, 0, -2)).toEqual([10, 8, 6, 4, 2]);
	});

	test("throws error when step is zero", () => {
		expect(() => range(0, 5, 0)).toThrow("Step must not be zero");
	});

	test("throws error when step is minues and the start is < end", () => {
		expect(() => range(0, 5, -1)).toThrow();
	});

	test("throws error when step is positve and the start is > end", () => {
		expect(() => range(5, 0, 1)).toThrow();
	});

	it("works with negative start and end", () => {
		expect(range(-3, 2)).toEqual([-3, -2, -1, 0, 1]);
	});
});
