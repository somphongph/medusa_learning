import { MedusaService } from "@medusajs/framework/utils";
import { Rental } from "./models/rental";
import { RentalConfiguration } from "./models/rental-configuration";

class RentalModuleService extends MedusaService({
  Rental,
  RentalConfiguration,
}) {}

export default RentalModuleService;
