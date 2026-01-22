import app from "./app"
import env from "./configurations/config"

app.listen(env.port, () => {console.log(`Server running on port ${env.port} and is in ${env.nodeEnv} mode`)});