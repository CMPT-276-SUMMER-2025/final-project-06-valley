import { TextEncoder, TextDecoder } from "util";

if (typeof global.TextEncoder === "undefined") 
{
    global.TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === "undefined") 
{
    global.TextDecoder = TextDecoder;
}


globalThis.importMeta = {
    env: {
        VITE_GEMINI_API_KEY: "fake-api-key", 
    }
};
