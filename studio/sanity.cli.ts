import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  server: {
    port: 3334,
  },
  api: {
    projectId: '4kbfqbj8',
    dataset: 'production',
  },
  deployment: {
    appId: 'eszjb10tgio1sa8pcgm559di',
    autoUpdates: true,
  },
})
