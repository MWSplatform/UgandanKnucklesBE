import { CronJob } from 'cron';
import { CrawlerLogger as logger } from '../utils/logger';
import FeedCrawler from './crawler/feed';

export async function register(): Promise<void> {
    logger.log('[Job] Crawl feed twitter');
    const crawler = new FeedCrawler();
    let job = new CronJob(crawler.getCrawlInterval(), () => crawler.crawl(), null, false, crawler.getTimezone?.());
    job.start();
}
