import Crawler from "../../interfaces/crawler";
import Tracker from "../helpers/tracker";
import FeedData from "../resources/feed";

export default class FeedCrawler implements Crawler {
  constructor() {}

  getTimezone: () => "UTC";

  getCrawlInterval(): string {
    return FeedData.crawlInterval;
  }

  name = "FeedCrawler";
  isCrawling: boolean;

  async crawl(): Promise<void> {
    Tracker.track(this, () => this.crawlImpl());
  }

  async crawlImpl(): Promise<void> {
    console.time("test");
    try {
      
    } catch (e) {
      console.log("error:", e);
    }
    console.timeEnd("test");
  }

  private async isValidUrl(string: string): Promise<boolean> {
    const regex =
      /^(https?:\/\/)?([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,6})(:[0-9]{1,5})?(\/.*)?$/;
    return regex.test(string);
  }
}
