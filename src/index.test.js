import { DataSource } from "@ares/core";
import { PaymentDatasource } from "./index.js";

describe("PaymentDatasource", () => {
  it("should initialize as a Datasource with RESTConnection injected", () => {
    const mockAres = {};
    const config = {
      name: "payment_generic",
      environments: {
        dev: {
          default: {}
        }
      }
    };
    
    const ds = new PaymentDatasource(mockAres, config);
    expect(ds).toBeInstanceOf(DataSource);
    expect(ds.environments.dev.default.driver.name).toBe("RESTConnection");
  });
});