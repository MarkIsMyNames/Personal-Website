import { createPlaywrightConfig, SiteServer } from '@markcom/web-config/playwright';

export default createPlaywrightConfig([SiteServer.Storybook, SiteServer.App]);
