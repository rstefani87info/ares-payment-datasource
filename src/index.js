import { DataSource, RESTConnection } from "@ares/core";

export class PaymentDatasource extends DataSource {
  /**
   * @description doclets.index.paymentDatasourceConstructor
   */
  constructor(aReS, dbConfig = {}) {
    const environments = dbConfig.environments || {};
    for (const env in environments) {
      for (const conn in environments[env]) {
        environments[env][conn].driver = RESTConnection;
      }
    }
    
    super(aReS, {
      ...dbConfig,
      environments
    });
  }
}