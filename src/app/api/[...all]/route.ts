import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const handlers = toNextJsHandler(auth);

export const GET = (req: Request) => handlers.GET(req);
export const POST = (req: Request) => handlers.POST(req);
