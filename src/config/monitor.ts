import * as appInsights from 'applicationinsights';
import { APP_INSIGHT_CONNECTION_URL } from '.';
import { AppLogger as logger } from "../utils/logger";

export function setup() {
    try {
        if (!APP_INSIGHT_CONNECTION_URL) {
            logger.error('[ENV] Missing APP_INSIGHT_CONNECTION_URL')
            return;
        }

        logger.log('Start App insight monitor')

        appInsights.setup(APP_INSIGHT_CONNECTION_URL)
            .setAutoDependencyCorrelation(true)
            .setAutoCollectRequests(true)
            .setAutoCollectPerformance(true, true)
            .setAutoCollectExceptions(true)
            .setAutoCollectDependencies(true)
            .setAutoCollectConsole(true)
            .setUseDiskRetryCaching(true)
            .setSendLiveMetrics(false)
            .setDistributedTracingMode(appInsights.DistributedTracingModes.AI)
            .start();
    } catch (e) {
        logger.error('[Monitor] failed to setup monitor', e)
    }
}

export function trackError(error: any) {
    appInsights.defaultClient?.trackException({
        exception: error,
    });
}
