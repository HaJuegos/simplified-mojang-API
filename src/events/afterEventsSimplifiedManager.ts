import * as mc from "@minecraft/server";

import { BaseEventManager } from "../core/eventsManager";

/**
 * Tipado generico general para obtener los argumentos del evento de un evento vanilla.
 * @template {keyof mc.WorldAfterEvents} K Valores vanillas a considerar.
 * @author HaJuegos - 08-12-2026
 */
type EventsArgsType<K extends keyof mc.WorldAfterEvents> = Parameters<Parameters<mc.WorldAfterEvents[K]["subscribe"]>[0]>[0];

/**
 * Funcion principal auxiliar que crea automaticamente el bundle de los eventos custom con templates genericos en sus llamadas.
 * @param {K} key Nombre del evento vanilla a crear.
 * @param {string} name Nombre simplificado del evento a crear.
 * @template {keyof mc.WorldAfterEvents} K Valor generico a considerar.
 * @returns {BaseEventManager<EventsArgsType<K>>} Devuelve el bundle definido dependiendo el evento seleccionado generico.
 * @author HaJuegos - 08-12-2026 
 */
const createEvent = <K extends keyof mc.WorldAfterEvents>(key: K, name: string) => {
    return new BaseEventManager<EventsArgsType<K>>(mc.world.afterEvents[key] as never, name);
};

/**
 * Clase principal que maneja los eventos after de forma simplificada para mejor manejo de errores.
 * @class AfterEventsSimplified
 * @version 2 - Simplificacion de la clase para hacerlo mas manejable.
 * @author HaJuegos - 11-03-2026
 */
class AfterEventsSimplified {
    private entityDieManager = createEvent("entityDie", "AfterEntityDie");
    private playerSpawnManager = createEvent("playerSpawn", "AfterPlayerSpawn");
    private worldLoadManager = createEvent("worldLoad", "AfterWorldLoad");
    private chatSendManager = createEvent("chatSend", "AfterChatSend");
    private itemUseManager = createEvent("itemUse", "AfterItemUse");
    private explosionManager = createEvent("explosion", "AfterExplodes");
    private onProjectileHitEntityManager = createEvent("projectileHitEntity", "AfterProyectileHitEntity");
    private onProjectileHitBlockManager = createEvent("projectileHitBlock", "AfterProyectileHitBlock");
    private onHitEntityManager = createEvent("entityHitEntity", "AfterHitEntity");
    private onEntityHurtManager = createEvent("entityHurt", "AfterHurtEntity");
    private onHealthEntityChangeManager = createEvent("entityHealthChanged", "AfterHealthChangeEntity");
    private onChangeDimensionManager = createEvent("playerDimensionChange", "AfterChangeDimension");
    private interactEntityManager = createEvent("playerInteractWithEntity", "AfterInteractEntity");
    private interactBlockManager = createEvent("playerInteractWithBlock", "AfterInteractBlock");
    private entitySpawnsManager = createEvent("entitySpawn", "AfterEntitySpawns");
    private effectAddManager = createEvent("effectAdd", "AfterEffectAdd");
    private placeBlockManager = createEvent("playerPlaceBlock", "AfterPlaceBlock");
    private breakBlockManager = createEvent("playerBreakBlock", "AfterBreakBlock");
    private dataEventsManager = createEvent("dataDrivenEntityTrigger", "AfterDataEvents");
    private changeInvManager = createEvent("playerInventoryItemChange", "AfterInvChangeOnPly");
    private onGetItem = createEvent("entityItemPickup", "AfterEntityPickItem");
    private onDropItem = createEvent("entityItemDrop", "AfterEntityDropItem");
    private playerJoinsManager = createEvent("playerJoin", "AfterPlayerJoins");
    private playerLeavesManager = createEvent("playerLeave", "AfterPlayerLeaves");
    private entityLoadWorld = createEvent("entityLoad", "AfterEntityLoadInWorld");
    private entityHealh = createEvent("entityHeal", "AfterEntityHealing");
    private entityRemove = createEvent("entityRemove", "AfterEntityRemove");
    private entityTamed = createEvent("entityTamed", "AfterEntityTamed");
    private soundCompleted = createEvent("soundCompleted", "AfterSoundFinish");
    private weatherChange = createEvent("weatherChange", "AfterWeatherChange");
    private playerStartBreakBlock = createEvent("playerStartBreakingBlock", "AfterPlayerStartBreakBlock");
    private playerCancelBreakBlock = createEvent("playerCancelBreakingBlock", "AfterPlayerCancelBreakBlock");
    private playerCraftSomething = createEvent("playerCraftRecipe", "AfterPlayerCraftSomething");
    private playerCursorGetItem = createEvent("playerCursorItemGrab", "AfterPlayerCursorGetItem");
    private playerCursorDropItem = createEvent("playerCursorItemRelease", "AfterPlayerCursorDropOrSetItem");

    /**
     * Método auxiliar que ejecuta los eventos relacionado cuando una entidad muere de forma simplificada.
     * @param {(args: mc.EntityDieAfterEvent) => void} callback Los argumentos del evento y su lógica.
     * @returns {void}
     * @author HaJuegos - 11-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onEntityDie((args) => {
     *     const entity = args.deadEntity;
     *     const source = args.damageSource;
     * 
     *     console.warn(`La entidad ${entity.typeId} murió en ${entity.location} debido a ${source.cause}.`);
     * });
     * ```
     */
    public onEntityDie(callback: (args: mc.EntityDieAfterEvent) => void): void {
        this.entityDieManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionado cuando un jugador respawnea de forma simplificada.
     * @param {(args: mc.PlayerSpawnAfterEvent) => void} callback Los argumentos del evento y su lógica.
     * @returns {void}
     * @author HaJuegos - 11-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onPlayerSpawns((args) => {
     *     const ply = args.player;
     *     const firstSpawn = args.initialSpawn;
     * 
     *     console.warn(`El Jugador ${ply.name} spawneó en ${ply.location}. (Primera aparicion: ${firstSpawn})`);
     * });
     * ```
     */
    public onPlayerSpawns(callback: (args: mc.PlayerSpawnAfterEvent) => void): void {
        this.playerSpawnManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un mundo se terminó de cargar de forma simplificada.
     * @param {(args: mc.WorldLoadAfterEvent) => void} callback Los argumentos del evento y su lógica.
     * @returns {void}
     * @author HaJuegos - 11-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onWorldReady(() => {
     *     console.warn(`El mundo se ha cargado correctamente`);
     * });
     * ```
     */
    public onWorldReady(callback: (args: mc.WorldLoadAfterEvent) => void): void {
        this.worldLoadManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando se recibe un mensaje en el chat de forma simplificada.
     * @param {(args: mc.ChatSendAfterEvent) => void} callback Los argumentos y lógica a ejecutar en el evento.
     * @returns {void}
     * @author HaJuegos - 14-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onSendMessageChat((args) => {
     *     console.warn(`El usuario ${args.sender.name} envio el mensaje ${args.message}`);
     * });
     * ```
     */
    public onSendMessageChat(callback: (args: mc.ChatSendAfterEvent) => void): void {
        this.chatSendManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando ya se usa el item de forma simplificada.
     * @param {(args: mc.ItemUseAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 15-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onUseItem((args) => {
     *     const ply = args.source;
     *     const item = args.itemStack;
     *     
     *     console.warn(`El Jugador ${ply.name} uso el item ${item.typeId}`);
     * });
     * ```
     */
    public onUseItem(callback: (args: mc.ItemUseAfterEvent) => void): void {
        this.itemUseManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando algo explotó de forma simplificada.
     * @param {(args: mc.ExplosionAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 17-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onExplodes((args) => {
     *     const source = args.source;
     * 
     *     if (source && source.typeId == 'minecraft:creeper') {
     *        console.warn(`Un creeper explotó.`);
     *     }
     * });
     * ```
     */
    public onExplodes(callback: (args: mc.ExplosionAfterEvent) => void): void {
        this.explosionManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un proyectil golpea una entidad de forma simplificada.
     * @param {(args: mc.ProjectileHitEntityAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 18-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onProjectileHitEntity((args) => {
     *     const sourceEntity = args.source;
     *     const hitEntity = args.getEntityHit().entity;
     * 
     *     console.warn(`${source?.typeId} ha golpeado a ${hitEntity.typeId}.`);
     * });
     * ```
     */
    public onProjectileHitEntity(callback: (args: mc.ProjectileHitEntityAfterEvent) => void): void {
        this.onProjectileHitEntityManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un proyectil golpea un bloque de forma simplificada.
     * @param {(args: mc.ProjectileHitBlockAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 18-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onProjectileHitBlock((args) => {
     *     const sourceEntity = args.source;
     *     const hitBlock = args.getBlockHit().entity;
     * 
     *     console.warn(`${source.typeId} ha golpeado al bloque ${hitBlock.typeId}.`);
     * });
     * ```
     */
    public onProjectileHitBlock(callback: (args: mc.ProjectileHitBlockAfterEvent) => void): void {
        this.onProjectileHitBlockManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando se golpea una entidad de forma simplificada.
     * @param {(args: mc.EntityHitEntityAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 18-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onHitEntity((args) => {
     *    const sourceEntity = args.damagingEntity;
     *    const hitEntity = args.hitEntity;
     * 
     *    console.warn(`${sourceEntity.typeId} ha golpeado a ${hitEntity.typeId}`);
     * });
     * ```
     */
    public onHitEntity(callback: (args: mc.EntityHitEntityAfterEvent) => void): void {
        this.onHitEntityManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando se lastima una entidad de forma simplificada.
     * @param {(args: mc.EntityHurtAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 18-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onHurtEntity((args) => {
     *    const source = args.damageSource;
     *    const sourceEntity = source.damagingEntity;
     *    const cause = source.cause;
     *    const hitEntity = args.hurtEntity;
     * 
     *    console.warn(`${sourceEntity.typeId} ha lastimado a ${hitEntity.typeId} mediante ${cause}`);
     * });
     * ```
     */
    public onHurtEntity(callback: (args: mc.EntityHurtAfterEvent) => void): void {
        this.onEntityHurtManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando la vida de una entidad cambia de forma simplificada.
     * @param {(args: mc.EntityHealthChangedAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 19-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onHealthEntityChange((args) => {
     *    console.warn(`${args.entity.typeId} tenia ${args.oldValue} de vida y ahora tiene ${args.newValue}.`);
     * });
     * ```
     */
    public onHealthEntityChange(callback: (args: mc.EntityHealthChangedAfterEvent) => void): void {
        this.onHealthEntityChangeManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador cambia de dimensión de forma simplificada.
     * @param {(args: mc.PlayerDimensionChangeAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onChangeDimension((args) => {
     *     const ply = args.player;
     *     const fromDime = args.fromDimension;
     *     const toDime = args.toDimension;
     * 
     *     console.warn(`${ply.name} estaba en el ${fromDime.id} y ahora está en ${toDime.id}.`);
     * });
     * ```
     */
    public onChangeDimension(callback: (args: mc.PlayerDimensionChangeAfterEvent) => void): void {
        this.onChangeDimensionManager.register(callback);
    };

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador interactuó con una entidad de forma simplificada.
     * @param {(args: mc.PlayerInteractWithEntityAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onInteractEntity((args) => {
     *     const ply = args.player;
     *     const hitEntity = args.target;
     * 
     *     console.warn(`${ply.name} interactuó con ${hitEntity.typeId}.`);
     * });
     * ```
     */
    public onInteractEntity(callback: (args: mc.PlayerInteractWithEntityAfterEvent) => void): void {
        this.interactEntityManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador interactuó con un bloque de forma simplificada.
     * @param {(args: mc.PlayerInteractWithBlockAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onInteractBlock((args) => {
     *     const ply = args.player;
     *     const block = args.block;
     * 
     *     console.warn(`${ply.name} interactuó con el bloque ${block.typeId}.`);
     * });
     * ```
     */
    public onInteractBlock(callback: (args: mc.PlayerInteractWithBlockAfterEvent) => void): void {
        this.interactBlockManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad spawnea de forma simplificada.
     * @param {(args: mc.EntitySpawnAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onEntitySpawns((args) => {
     *     console.warn(`${args.entity.typeId} ha spawneado en el mundo`);
     * });
     * ```
     */
    public onEntitySpawns(callback: (args: mc.EntitySpawnAfterEvent) => void): void {
        this.entitySpawnsManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un efecto es añadido en una entidad o jugador de forma simplificada.
     * @param {(args: mc.EffectAddAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onAddsEffect((args) => {
     *     console.warn(`${args.entity.typeId} ahora tiene el efecto ${args.effect.displayName}.`);
     * });
     * ```
     */
    public onAddsEffect(callback: (args: mc.EffectAddAfterEvent) => void): void {
        this.effectAddManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un bloque es colocado de forma simplificada.
     * @param {(args: mc.PlayerPlaceBlockAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onPlaceBlock((args) => {
     *     console.warn(`${args.player.name} coloco el bloque ${args.block.typeId}.`);
     * });
     * ```
     */
    public onPlaceBlock(callback: (args: mc.PlayerPlaceBlockAfterEvent) => void): void {
        this.placeBlockManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un bloque es roto de forma simplificada.
     * @param {(args: mc.PlayerBreakBlockAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 23-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onBreakBlock((args) => {
     *     console.warn(`${args.player.name} rompio el bloque ${args.block.typeId}.`);
     * });
     * ```
     */
    public onBreakBlock(callback: (args: mc.PlayerBreakBlockAfterEvent) => void): void {
        this.breakBlockManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad ejecuta uno o varios de sus eventos de su JSON para cambiar componentes, o también por comandos como /event. De forma más simple, sirve como un log de cuales component groups cambió la entidad en ese instante.
     * @param {(args: mc.DataDrivenEntityTriggerAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 26-03-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.getEntityEvents((args) => {
     *     const entity = args.entity;
     *     const events = args.getModifiers();
     * 
     *     if (entity.typeId == 'minecraft:player' && entity instanceof mc.Player) {
     *        console.warn(`${entity.name} ha cambiado de componentes: ${JSON.stringify(events)}`);
     *     }
     * });
     * ```
     */
    public getEntityEvents(callback: (args: mc.DataDrivenEntityTriggerAfterEvent) => void): void {
        this.dataEventsManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un item se remueve o añade a un inventario de un jugador de forma simplificada.
     * @param {(args: mc.PlayerInventoryItemChangeAfterEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 01-04-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onPlyInvChange((args) => {
     *     const previusItem = args.beforeItemStack;
     *     const newItem = args.itemStack;
     *     const ply = args.player;
     *     const slotI = args.slot;
     *     const invType = args.inventoryType;
     * 
     *     console.warn(`${ply.name} previamente tenía el item ${previusItem.typeId} en el slot ${slotI} en el inventario ${invType}; Y ahora tiene el item ${newItem.typeId} en su lugar`);
     * });
     * ```
     */
    public onPlyInvChange(callback: (args: mc.PlayerInventoryItemChangeAfterEvent) => void): void {
        this.changeInvManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad obtiene items de forma simplificada.
     * @param {(args: mc.EntityItemPickupAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 19-06-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onGetItemEntity((args) => {
     *      const item = args.items;
     *      const entity = args.entity;
     *      
     *      console.log(`${entity.typeId} ha agarrado los items ${JSON.stringify(item)}.`);
     * });
     * ```
     */
    public onGetItemEntity(callback: (args: mc.EntityItemPickupAfterEvent) => void): void {
        this.onGetItem.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad dropea items de forma simplificada.
     * @param {(args: mc.EntityItemDropAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 19-06-2026 
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onDropItemEntity((args) => {
     *      const item = args.items;
     *      const entity = args.entity;
     *      
     *      console.log(`${entity.typeId} ha dropeado los items ${JSON.stringify(item)}.`);
     * });
     * ```
     */
    public onDropItemEntity(callback: (args: mc.EntityItemDropAfterEvent) => void): void {
        this.onDropItem.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador se une al mundo de forma simplificada.
     * @param {(args: mc.PlayerJoinAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 21-06-2026 
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onPlayerJoinsWorld((args) => {
     *      const name = args.playerName;
     *      
     *      console.log(`${name} entró al mundo.`);
     * });
     * ```
     */
    public onPlayerJoinsWorld(callback: (args: mc.PlayerJoinAfterEvent) => void): void {
        this.playerJoinsManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador se va del mundo de forma simplificada.
     * @param {(args: mc.PlayerLeaveAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 21-06-2026 
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onPlayerLeavesWorld((args) => {
     *      const name = args.playerName;
     *
     *      console.log(`${name} salió del mundo.`);
     * });
     * ```
     */
    public onPlayerLeavesWorld(callback: (args: mc.PlayerLeaveAfterEvent) => void): void {
        this.playerLeavesManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad se carga en el mundo de forma simplificada.
     * @param {(args: mc.EntityLoadAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 21-07-2026 
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onEntityLoadInWorld((args) => {
     *      const typeId = args.entity;
     *
     *      console.log(`${typeId} se cargó en el mundo previamente.`);
     * });
     * ```
     */
    public onEntityLoadInWorld(callback: (args: mc.EntityLoadAfterEvent) => void): void {
        this.entityLoadWorld.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad se curó de diferentes formas de forma simplificada.
     * @param {(args: mc.EntityHealBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 19-06-2026
     * @public
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onEntityHeals((args) => {
     *      const sourceHealh = args.healSource;
     *      const entity = args.healedEntity;
     * 
     *      console.log(`${entity.typeId} se regeneró por vía ${sourceHealh.cause}.`);      
     * });
     * ```
     */
    public onEntityHeals(callback: (args: mc.EntityHealAfterEvent) => void): void {
        this.entityHealh.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad es removida del mundo detectando solo su ID de forma simplificada.
     * @param {(args: mc.EntityRemoveAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @public
     * @author HaJuegos - 06-08-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @example
     * ```ts
     * afterEventsSimplified.onEntityRemove((args) => {
     *      const typeID = args.typeId;
     *      const entityID = args.removedEntityId;
     * 
     *      console.log(`${typeId} fue eliminado del mundo, su id era ${entityID}.`);      
     * });
     * ```
     */
    public onEntityRemove(callback: (args: mc.EntityRemoveAfterEvent) => void): void {
        this.entityRemove.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando una entidad es domada de forma simplificada.
     * @param {(args: mc.EntityTamedAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 30-08-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onTamedEntity((args) => {
     *      const { tamingEntity: sourceEntity, entity } = args
     * 
     *      console.log(`${sourceEntity.typeId} ha domando a la entidad ${entity.typeId}.`);      
     * });
     * ```
     */
    public onTamedEntity(callback: (args: mc.EntityTamedAfterEvent) => void): void {
        this.entityTamed.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando un sonido termina de forma simplificada.
     * @param {(args: mc.SoundCompletedAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 30-08-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onSoundFinish((args) => {
     *      const { soundInstanceId: idSound } = args
     * 
     *      console.log(`${idSound} ha terminado o ha dejado de sonar.`);      
     * });
     * ```
     */
    public onSoundFinish(callback: (args: mc.SoundCompletedAfterEvent) => void): void {
        this.soundCompleted.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando el clima ha cambiado en una dimension de forma simplificada.
     * @param {(args: mc.WeatherChangeAfterEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 30-08-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onWeatherChange((args) => {
     *      const { dimension, newWeather, previousWeather } = args
     * 
     *      console.log(`En la dimension ${dimension.id} el clima ha pasado de ${previousWeather} a ${newWeather}.`);
     * });
     * ```
     */
    public onWeatherChange(callback: (args: mc.WeatherChangeAfterEvent) => void): void {
        this.weatherChange.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando un jugador comienza a minar un bloque de forma simplificada.
     * @param {(args: mc.PlayerStartBreakingBlockAfterEvent) => void} callback Los parametros del evento relacionado.
     * @returns {void}
     * @author HaJuegos - 07-12-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onPlyStartBreakBlock((args) => {
     *      const { player: ply, block } = args
     * 
     *      console.log(`${ply.name} comenzo a minar el bloque ${block.typeId}.`);
     * });
     * ```
     */
    public onPlyStartBreakBlock(callback: (args: mc.PlayerStartBreakingBlockAfterEvent) => void): void {
        this.playerStartBreakBlock.register(callback);
    };

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando un jugador cancela la accion de minar un bloque de forma simplificada.
     * @param {(args: mc.PlayerCancelBreakingBlockAfterEvent) => void} callback Los parametros del evento relacionado.
     * @returns {void}
     * @author HaJuegos - 07-12-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onPlyCancelBreakBlock((args) => {
     *      const { player: ply, block } = args
     * 
     *      console.log(`${ply.name} dejo de minar el bloque ${block.typeId}.`);
     * });
     * ```
     */
    public onPlyCancelBreakBlock(callback: (args: mc.PlayerCancelBreakingBlockAfterEvent) => void): void {
        this.playerCancelBreakBlock.register(callback);
    };

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados despues de que un jugador craftea algo de forma simplificada.
     * @param {(args: mc.PlayerCraftRecipeAfterEvent) => void} callback Los parametros del evento relacionado.
     * @returns {void}
     * @author HaJuegos - 07-12-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onPlyCraftSomething((args) => {
     *      const { player: ply, itemStack: item, block } = args;
     *
     *      console.log(`${ply.name} crafteo ${item?.typeId} en el bloque ${block?.typeId}.`);
     * });
     * ```
     */
    public onPlyCraftSomething(callback: (args: mc.PlayerCraftRecipeAfterEvent) => void): void {
        this.playerCraftSomething.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando el cursor de un jugador agarra un item de forma simplificada.
     * @param {(args: mc.PlayerCursorItemGrabAfterEvent) => void} callback Los parametros del evento relacionado.
     * @returns {void}
     * @author HaJuegos - 07-12-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onPlyCursorGetItem((args) => {
     *      const { player: ply, item } = args;
     *
     *       console.log(`${ply.name} agarro el item ${item.typeId} por medio de su cursor.`);
     * });
     * ```
     */
    public onPlyCursorGetItem(callback: (args: mc.PlayerCursorItemGrabAfterEvent) => void): void {
        this.playerCursorGetItem.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando el cursor de un jugador dropea o pone un item de forma simplificada.
     * @param {(args: mc.PlayerCursorItemReleaseAfterEvent) => void} callback Los parametros del evento relacionado.
     * @returns {void}
     * @author HaJuegos - 07-12-2026
     * @afterEvent Método que detecta el evento después de que suceda. Obteniendo la información sin permitir modificarla en su mayoría.
     * @public
     * @example
     * ```ts
     * afterEventsSimplified.onPlyCursorDropOrSetItem((args) => {
     *      const { player: ply, item } = args;
     *
     *       console.log(`${ply.name} solto o dejo en otro lado el item ${item.typeId} por medio de su cursor.`);
     * });
     */
    public onPlyCursorDropOrSetItem(callback: (args: mc.PlayerCursorItemReleaseAfterEvent) => void): void {
        this.playerCursorDropItem.register(callback);
    }
}

export const afterEventsSimplified = new AfterEventsSimplified();