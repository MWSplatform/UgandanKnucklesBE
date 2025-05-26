import moment from "moment";
import Crawler from "../../interfaces/crawler";
import sendLog from "../../utils/slack-bot";
import { CrawlerLogger as logger } from '../../utils/logger';

namespace Tracker {
    let lastRunningDateByCrawlerMap = new Map<string, string>();

    export async function track(crawler: Crawler, crawl: () => void): Promise<void> {
        if (crawler.isCrawling) {
            logger.warn(`Previous ${crawler.name} job is still running`);
            sendLog({ msg: `Previous ${crawler.name} job is still running` });
            return;
        }
    
        crawler.isCrawling = true;

        let lastRunningDate = lastRunningDateByCrawlerMap.get(crawler.name);
        let newDate = moment().format("DD-MM-YYYY");

        if (!lastRunningDate || lastRunningDate != newDate) {
            lastRunningDateByCrawlerMap.set(crawler.name, newDate);
            sendLog({ msg: `${crawler.name} job starts running in ${newDate}` });
        }
    
        try {
            await crawl();
        } finally {
            crawler.isCrawling = false;
        }
    }
    
}

export default Tracker;