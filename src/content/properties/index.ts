import type { Property } from "../model"
import { pg1 } from "./pg-1"
import { pg2 } from "./pg-2"
import { pg3 } from "./pg-3"
import { pg4 } from "./pg-4"
import { pg5 } from "./pg-5"

/**
 * The 5 Dwarkesh PG properties (owner-confirmed count), in display order.
 * To fill a PG: edit its own file (pg-N.ts); add photos with scripts/add-photos.mjs.
 */
export const properties: Property[] = [pg1, pg2, pg3, pg4, pg5]
