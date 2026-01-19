import { db } from "@/db/db";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
	emailAndPassword: {
		enabled: true
	},
	// caching user sessions - prevents from calling api to get user information, 
	// caches them for short period of time
	session: {
		cookieCache: {
			enabled: true,
			maxAge: 60 * 5, // 5 minutes
		}
	},
	/*
		? rate limiter - this is with arcjet in [...all]/route.ts 
	*/ 
	// social providers
	socialProviders: {
		github: {
			clientId: process.env.GITHUB_CLIENT_ID!,
			clientSecret: process.env.GITHUB_CLIENT_SECRET!
		},
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID!,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
		}
	},
	plugins: [
		nextCookies() // make sure how to set cookies in next.js ()
	],
	database: drizzleAdapter(db, {
		provider: "pg", // or "mysql", "sqlite"
	}),
});