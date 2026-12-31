import { PaymentDatasource } from "../src/index.js";

/**
 * Example 1: Creating a Custom Payment Provider
 * 
 * This example demonstrates how to create a custom payment provider 
 * by extending the generic PaymentDatasource.
 */

class MyCustomPaymentDatasource extends PaymentDatasource {
  constructor(aReS, config = {}) {
    super(aReS, config);
    console.log(`[${this.name}] Initialized Custom Payment Datasource`);
  }
}

// eslint-disable-next-line require-await
async function run() {
  console.log("--- 01: Defining a Custom Payment Datasource ---");

  // Mock aReS context
  const mockAresContext = {};

  // Create an instance of the custom provider
  const myProvider = new MyCustomPaymentDatasource(mockAresContext, {
    name: "my_custom_provider",
    environments: {
      test: {
        default: {
          host: "https://api.sandbox.myprovider.com",
          apiKey: "sandbox_key_12345"
        }
      },
      production: {
        default: {
          host: "https://api.myprovider.com",
          apiKey: "live_key_98765"
        }
      }
    }
  });

  console.log("Provider Name:", myProvider.name);
  
  // Notice that RESTConnection has been automatically injected as the driver
  const testDriver = myProvider.environments.test.default.driver.name;
  console.log("Injected Driver for 'test' environment:", testDriver);

}

run().catch(console.error);
