import Anthropic from "@anthropic-ai/sdk";

// One shared client for the whole project.
// It finds the credentials by itself: ANTHROPIC_API_KEY (from .env) or an `ant auth login` profile.
export const client = new Anthropic();
