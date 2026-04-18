import {Service, ServiceContext} from "@vtex/api";
import {Clients} from "./clients";

declare global {
  type Context = ServiceContext<Clients>;
}

export default new Service<Clients>({
  clients: {
    implementation: Clients,
    options: {
      default: {
        retries: 2,
        timeout: 10000,
      },
    },
  },
  routes: {
    inventory: async (ctx: Context) => {
      const {skuId, warehouseId} = ctx.vtex.route.params;

      if (!skuId || !warehouseId) {
        ctx.status = 400;
        ctx.body = {error: "SKU ID and Warehouse ID are required"};
        return;
      }

      try {
        const inventory = await ctx.clients.logistics.getInventoryBySkuAndWarehouse(skuId, warehouseId);
        ctx.status = 200;
        ctx.body = inventory;
      } catch (error) {
        ctx.status = 500;
        ctx.body = {error: "Failed to fetch inventory", details: (error as Error).message};
      }
    },
  },
});
