import { app } from "./app";
import { ENV } from "./config/env";

app.listen(ENV.PORT, () => {
  console.log(`Multiverse Creatures API running on port ${ENV.PORT}`);
});