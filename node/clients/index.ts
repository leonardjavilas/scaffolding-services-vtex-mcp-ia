import {IOClients, LogisticsClient} from "@vtex/api";

// Add your custom clients here
export class Clients extends IOClients {
  public get logistics() {
    return this.getOrSet("logistics", LogisticsClient);
  }
}
