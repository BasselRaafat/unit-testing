/// <reference types="vitest" />
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		globals: true,
		setupFiles: "./tests/setup.ts",
		environment: "jsdom",
		include: ["**/*.{test,spec}.{js,ts,tsx,jsx}"],
	},
});
