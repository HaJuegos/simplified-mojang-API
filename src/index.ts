// All Simplified API Methods

export { afterEventsSimplified } from "./events/afterEventsSimplifiedManager";
export { beforeEventsSimplified } from "./events/beforeEventsSimplifiedManager";
export { worldToolsSimplified } from "./events/worldToolsSimplifiedManager";
export { debugToolsSimplified } from "./events/debugToolsSimplified";
export { fakePlysSimplified } from "./events/fakePlysManagerSimplified";
export { customEventsManager } from './events/customToolsManager';

// Error Core Method
export { CatLogHandler } from "./core/errorHandler";


// Public Types in Methods
export type {
    IconTextureWaypoint,
    CustomWayPointsParams,
    CustomFloatingTextParams,
    EventRegister,
    ManualDamageItemParams,
    LockItemsInvParams,
    CustomFormParams,
    ButtonFormBase,
    CustomTimerParam
} from "./core/customTypes";