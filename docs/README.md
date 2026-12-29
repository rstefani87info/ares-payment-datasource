# ARES Payment Datasource

This module provides the core infrastructure for interacting with digital payment gateways (both fiat and cryptocurrencies) within the ARES framework.

## Architecture

Instead of directly extending the generic SQL/NoSQL \`Datasource\` from \`@ares/core\`, all payment provider modules in the ARES ecosystem must extend \`PaymentDatasource\`.

\`PaymentDatasource\` acts as an abstraction layer that automatically configures the \`RESTConnection\` driver (from \`@ares/data-rest-connection\`) for all environments. This ensures that every payment provider communicates consistently over HTTP/REST, inheriting standard connection lifecycle, query execution, and payload mapping behaviors.

## Implementation Guidelines

When implementing a new payment provider (e.g., Stripe, PayPal, Coinbase):

1. **Extend \`PaymentDatasource\`**:
   Your main class must inherit from \`PaymentDatasource\`.
   
   \`\`\`javascript
   import { PaymentDatasource } from "@ares/payment-datasource";

   export default class MyNewProviderDatasource extends PaymentDatasource {
     constructor(aReS, dbConfig = {}) {
       super(aReS, dbConfig);
     }
   }
   \`\`\`

2. **Schema & Models**:
   As the abstraction grows, \`PaymentDatasource\` will define standard \`SchemaDefinition\` and \`EntityDefinition\` properties for transactions (e.g., standardizing monetary values to \`amount_cents\` as \`BIGINT\` and \`currency\` as an ISO string). Provider-specific modules should map their proprietary payload formats to these standard definitions using \`DatasourceRequestMapper\`.

3. **Queries & Mappers**:
   Register queries (like \`createPaymentIntent\`, \`refundTransaction\`, \`verifyWebhook\`) within the \`queries\` configuration. These will be automatically processed by the \`RESTConnection\` using \`XHRWrapper\`.

## Examples

Refer to the \`examples/\` directory for working demonstrations:
- \`01CreateCustomProvider.js\`: How to initialize and extend the generic class.
- \`02ExecuteRESTQueries.js\`: How the underlying \`RESTConnection\` maps to query execution.
