import { AgentPlugin } from "@vitest-agent/plugin";
import { configDefaults, defineConfig } from "vitest/config";

/** One project per package under `pkgs/` that has tests. */
const pkg = (name: string, dir: string) => ({
	extends: true,
	test: {
		name,
		environment: "node",
		include: [`pkgs/${dir}/__test__/**/*.{test,spec}.{ts,tsx,js,jsx}`],
		exclude: [...configDefaults.exclude, `pkgs/${dir}/__test__/{fixtures,snapshots,utils}/**`],
	},
});

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: { lines: 70, functions: 70, statements: 70, branches: 65 },
		}),
	],
	test: {
		projects: [
			pkg("@savvy-web/dependency-package", "dependency"),
			pkg("@savvy-web/fixed-1", "fixed-1"),
			pkg("@savvy-web/fixed-2", "fixed-2"),
			pkg("@savvy-web/linked-1", "linked-1"),
			pkg("@savvy-web/linked-2", "linked-2"),
			pkg("@savvy-web/orphan-package", "orphan"),
			pkg("@savvy-web/standalone-package", "standalone"),
		],
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			thresholds: { lines: 50, functions: 50, statements: 50, branches: 50 },
		},
	},
});
