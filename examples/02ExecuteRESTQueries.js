import { PaymentDatasource } from "../src/index.js";

/**
 * Example 2: Interacting with RESTConnection
 * 
 * This example shows how the PaymentDatasource relies on RESTConnection
 * to execute HTTP queries against a payment gateway.
 */

async function run() {
  console.log("--- 02: Executing Queries via RESTConnection ---");

  const mockAresContext = {};

  const ds = new PaymentDatasource(mockAresContext, {
    name: "generic_provider",
    environments: {
      test: {
        default: {
          host: "https://jsonplaceholder.typicode.com", // Dummy REST API for testing
        }
      }
    },
    queries: {
      "getPaymentStatus": {
        method: "GET",
        isJWTSensible: false
      }
    }
  });

  // Load the query mappers
  await ds.loadQueries();

  // In a real scenario, you would obtain a connection (RESTConnection instance)
  // and execute the query mapper. 
  // const conn = await ds.getConnection({ options: { env: 'test' } }, ds.getPaymentStatus);
  // const result = await ds.query({ options: { env: 'test' } }, { url: "/todos/1" }, ds.getPaymentStatus);
  
  console.log("Query mapper loaded successfully:", !!ds.getPaymentStatus);
  console.log("Query Method:", ds.getPaymentStatus.method);
}

run().catch(console.error);
