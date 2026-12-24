import { getPayload } from "payload";
import config from "@/payload/payload.config";

const payload = await getPayload({ config });
console.log("pushed, collections:", payload.config.collections.length);
