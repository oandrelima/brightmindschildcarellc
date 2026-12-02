import { config } from './config.js'
import { updateMemberOAuthSettings } from './daxkoClient.js'

async function main() {
  if (!config.daxko.isMemberOAuthConfigured) {
    console.error(
      'Missing required Daxko environment variables. Configure DAXKO_ORG_CLIENT_ID, DAXKO_API_CLIENT_ID, DAXKO_API_CLIENT_SECRET, and DAXKO_OAUTH_REDIRECT_URI in your .env file first.'
    )
    process.exit(1)
  }

  console.info('Registering Member OAuth2 redirect URI with Daxko...')
  console.info(`  Redirect URI: ${config.daxko.oauthRedirectUri}`)

  await updateMemberOAuthSettings({
    validRedirectUris: [config.daxko.oauthRedirectUri],
    signUpUrl: `${config.frontendOrigin}/parent-portal`,
  })

  console.info('Successfully updated Daxko Member OAuth2 settings.')
}

main().catch((err) => {
  console.error('Failed to configure Daxko Member OAuth2 settings:', err instanceof Error ? err.message : err)
  process.exit(1)
})
