import * as mc from "@minecraft/server";

import { BaseEventManager } from "../core/eventsManager";

/**
 * Tipado generico general para obtener los argumentos del evento de un evento vanilla.
 * @template {keyof mc.WorldAfterEvents} K Valores vanillas a considerar.
 * @author HaJuegos - 08-12-2026
 */
type EventsArgsType<E extends { subscribe: (...args: any[]) => any; }> = Parameters<Parameters<E["subscribe"]>[0]>[0];

/**
 * Funcion principal auxiliar que crea automaticamente el bundle de los eventos custom con templates genericos en sus llamadas.
 * @param {E} event Nombre del evento vanilla a crear.
 * @param {string} name Nombre simplificado del evento a crear.
 * @template {{ subscribe: (...args: any[]) => any }} E Valor generico a considerar.
 * @returns {BaseEventManager<EventsArgsType<E>>} Devuelve el bundle definido dependiendo el evento seleccionado generico.
 * @author HaJuegos - 08-12-2026 
 */
const createEvent = <E extends { subscribe: (...args: any[]) => any; }>(event: E, name: string) => {
    return new BaseEventManager<EventsArgsType<E>>(event as never, name);
};

/**
 * Clase principal que maneja los eventos before de forma simplificada para mejor manejo de errores.
 * @class BeforeEventsSimplified
 * @version 2 - Simplificacion de la clase para hacerlo mas manejable.
 * @author HaJuegos - 11-03-2026
 */
class BeforeEventsSimplified {
    private startUpManager = createEvent(mc.system.beforeEvents.startup, "BeforeStartup");
    private shutDownManager = createEvent(mc.system.beforeEvents.shutdown, "BeforeShutdown");
    private interactBlockManager = createEvent(mc.world.beforeEvents.playerInteractWithBlock, "BeforeInteractBlock");
    private chatSendManager = createEvent(mc.world.beforeEvents.chatSend, "BeforeChatSend");
    private itemUseManager = createEvent(mc.world.beforeEvents.itemUse, "BeforeItemUse");
    private explosionManager = createEvent(mc.world.beforeEvents.explosion, "BeforeExplodes");
    private interactEntityManager = createEvent(mc.world.beforeEvents.playerInteractWithEntity, "BeforeInteractEntity");
    private effectAddManager = createEvent(mc.world.beforeEvents.effectAdd, "BeforeAddEffect");
    private placeBlockManager = createEvent(mc.world.beforeEvents.playerPlaceBlock, "BeforePlayerPlaceBlock");
    private breakBlockManager = createEvent(mc.world.beforeEvents.playerBreakBlock, "BeforePlayerBreakBlock");
    private entityHurtManager = createEvent(mc.world.beforeEvents.entityHurt, "BeforeEtntityHurt");
    private entityItemPickUpManager = createEvent(mc.world.beforeEvents.entityItemPickup, "BeforeEntityItemPickup");
    private entityHealing = createEvent(mc.world.beforeEvents.entityHeal, "BeforeEntityHealing");
    private entityRemove = createEvent(mc.world.beforeEvents.entityRemove, "BeforeEntityRemove");
    private entityTamed = createEvent(mc.world.beforeEvents.entityTamed, "BeforeEntityTamed");
    private weatherChange = createEvent(mc.world.beforeEvents.weatherChange, "BeforeWeatherChange");

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando el add-on se carga por primera vez
     * @param {(args: mc.StartupEvent) => void} callback Los argumentos del evento y su lógica.
     * @returns {void}
     * @author HaJuegos - 11-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onAddonStarts((args) => {
     *     console.warn('El addon está iniciando');
     * });
     * ```
    */
    public onAddonStarts(callback: (args: mc.StartupEvent) => void): void {
        this.startUpManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un mundo o servidor se cierra de forma simplificada.
     * @param {(args: mc.ShutdownEvent) => void} callback Los argumentos del evento y su lógica.
     * @returns {void}
     * @author HaJuegos - 11-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onAddonStops((args) => {
     *     console.warn('El addon se está deteniendo');
     * });
     * ```
    */
    public onAddonStops(callback: (args: mc.ShutdownEvent) => void): void {
        this.shutDownManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando se interactúa con un bloque antes de que pase de forma simplificada.
     * @param {(args: mc.PlayerInteractWithBlockBeforeEvent) => void} callback Los argumentos del evento y su lógica.
     * @returns {void}
     * @author HaJuegos - 11-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onInteractBlock((args) => {
     *     console.warn(`Se está interactuando con el bloque ${args.block.typeId}`);
     * });
     * ```
    */
    public onInteractBlock(callback: (args: mc.PlayerInteractWithBlockBeforeEvent) => void): void {
        this.interactBlockManager.register(callback);
    }

    /**
     * Método auxiliar que controla los eventos del chat, manejando los mensajes enviados antes de que se muestren.
     * @param {(args: mc.ChatSendBeforeEvent) => void} callback Los argumentos del evento y su lógica.
     * @returns {void}
     * @author HaJuegos - 14-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.chatManager((args) => {
     *     console.warn(`El usuario ${args.sender.name} ha enviado el mensaje ${args.message}`);
     *     args.cancel = true; // El mensaje que envió el jugador es cancelado.
     * });
     * ```
     */
    public chatManager(callback: (args: mc.ChatSendBeforeEvent) => void): void {
        this.chatSendManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando se va a usar un item de forma simplificada.
     * @param {(args: mc.ItemUseBeforeEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 15-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onUseItem((args) => {
     *     console.warn(`Se está usando el item ${args.itemStack.typeId}.`);
     *     args.cancel = true;
     * });
     * ```
     */
    public onUseItem(callback: (args: mc.ItemUseBeforeEvent) => void): void {
        this.itemUseManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando algo está a punto de explotar de forma simplificada.
     * @param {(args: mc.ExplosionBeforeEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 17-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onExplosion((args) => {
     *     const source = args.source;
     *     
     *     if (source && source.typeId == 'minecraft:creeper') {
     *         console.warn(`Un creeper está a punto de explotar.`);
     *         args.cancel = true; // Ya no va a explotar.
     *     }
     * });
     * ```
     */
    public onExplosion(callback: (args: mc.ExplosionBeforeEvent) => void): void {
        this.explosionManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador va a interactuar con una entidad de forma simplificada.
     * @param {(args: mc.PlayerInteractWithEntityBeforeEvent) => void} callback Los eventos relacionados a ejecutar.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onInteractEntity((args) => {
     *     const ply = args.player;
     *     const hitEntity = args.target;
     * 
     *     console.warn(`${ply.name} está interactuando con ${hitEntity.typeId}.`);
     * 
     *     args.cancel = true; // ya no se puede.
     * });
     * ```
     */
    public onInteractEntity(callback: (args: mc.PlayerInteractWithEntityBeforeEvent) => void): void {
        this.interactEntityManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un efecto está a punto de darse a una entidad de forma simplificada.
     * @param {(args: mc.EffectAddBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onEffectAdds((args) => {
     *     console.warn(`${args.entity.typeId} tendrá el efecto ${args.effect.displayName}.`);
     *     args.cancel = true; // Ahora ya no sucede.
     * });
     * ```
     */
    public onEffectAdds(callback: (args: mc.EffectAddBeforeEvent) => void): void {
        this.effectAddManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador va a colocar un bloque de forma simplificada.
     * @param {(args: mc.PlayerPlaceBlockBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 20-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onPlaceBlock((args) => {
     *     console.warn(`${args.player.name} va a colocar el bloque ${args.block.typeId}.`);
     *     args.cancel = true; // Ahora ya no puede colocarlo
     * });
     * ```
     */
    public onPlaceBlock(callback: (args: mc.PlayerPlaceBlockBeforeEvent) => void): void {
        this.placeBlockManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando un jugador va a romper un bloque de forma simplificada. 
     * @param {(args: mc.PlayerBreakBlockBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 23-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onBreakBlock((args) => {
     *     console.warn(`${args.player.name} va a romper el bloque ${args.block.typeId}.`);
     *     args.cancel = true; // Ahora ya no puede romperlo
     * });
     * ```
     */
    public onBreakBlock(callback: (args: mc.PlayerBreakBlockBeforeEvent) => void): void {
        this.breakBlockManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad va a ser lastimada de forma simplificada.
     * @param {(args: mc.EntityHurtBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 19-06-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onEntityHurt((args) => {
     *      const hurtEntity = args.hurtEntity;
     *      const source = args.damageSource;
     *      const sourceEntity = source.damagingEntity;
     * 
     *      if (hurtEntity && sourceEntity) {
     *          console.log(`${sourceEntity.typeId} va a lastimar a ${hurtEntity.typeId}.`);
     * 
     *          args.cancel = true; // Ya no funciona       
     *      }
     * });
     * ```
     */
    public onEntityHurt(callback: (args: mc.EntityHurtBeforeEvent) => void): void {
        this.entityHurtManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad va a agarrar un item forma simplificada.
     * @param {(args: mc.EntityItemPickupBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 19-06-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onItemPickupEntity((args) => {
     *      const item = args.item;
     *      const entity = args.entity;
     * 
     *      console.log(`${entity.typeId} va a obtener el item ${item.typeId}.`);
     *      args.cancel = true; // Ya no funciona      
     * });
     * ```
     */
    public onItemPickupEntity(callback: (args: mc.EntityItemPickupBeforeEvent) => void): void {
        this.entityItemPickUpManager.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad se va a curar de diferentes formas de forma simplificada.
     * @param {(args: mc.EntityHealBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 19-06-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onEntityHeal((args) => {
     *      const sourceHealh = args.healSource;
     *      const entity = args.healedEntity;
     * 
     *      console.log(`${entity.typeId} se va a regenerar con ${sourceHealh.cause}.`);
     *      args.cancel = true; // Ya no funciona      
     * });
     * ```
     */
    public onEntityHeal(callback: (args: mc.EntityHealBeforeEvent) => void): void {
        this.entityHealing.register(callback);
    }

    /**
     * Método auxiliar que ejecuta los eventos relacionados cuando una entidad va a ser removida del mundo de forma simplificada.
     * @param {(args: mc.EntityRemoveBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @public
     * @author HaJuegos - 06-08-2026
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * beforeEventsSimplified.onEntityRemoved((args) => {
     *      const entityRemoved = args.removedEntity;
     * 
     *      console.log(`${entityRemoved.typeId} va a ser eliminado del mundo.`);
     *      args.cancel = true; // Ya no se eliminará.      
     * });
     * ```
     */
    public onEntityRemoved(callback: (args: mc.EntityRemoveBeforeEvent) => void): void {
        this.entityRemove.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando una entidad va a ser domada de forma simplificada.
     * @param {(args: mc.EntityTamedBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 30-08-2026
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @public
     * @example
     * ```ts
     * beforeEventsSimplified.onEntityTame((args) => {
     *      const { tamingEntity: sourceEntity, entity } = args
     * 
     *      console.log(`${sourceEntity.typeId} va a domar a la entidad ${entity.typeId}.`);
     * 
     *      args.cancel = true; // Ya no puede ser domada.
     * });
     * ```
     */
    public onEntityTame(callback: (args: mc.EntityTamedBeforeEvent) => void): void {
        this.entityTamed.register(callback);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados cuando el clima va a cambiar de forma simplificada.
     * @param {(args: mc.WeatherChangeBeforeEvent) => void} callback Los eventos relacionados.
     * @returns {void}
     * @author HaJuegos - 30-08-2026
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @public
     * @example
     * ```ts
     * beforeEventsSimplified.onWeatherChange((args) => {
     *      const { previousWeather, newWeather } = args
     * 
     *      console.log(`El clima va a pasar de ${previousWeather} a ${newWeather}.`);
     * 
     *      args.cancel = true; // Ya no va a ocurrir.
     * });
     * ```
     */
    public onWeatherChange(callback: (args: mc.WeatherChangeBeforeEvent) => void): void {
        this.weatherChange.register(callback);
    }

    // Metodos no auxiliares

    /**
     * Método auxiliar que registra y ejecuta los eventos relacionados cuando se quiere registrar un custom component de un bloque.
     * @param {string} nameComponent Nombre del componente en cuestión a registrar.
     * @param {mc.BlockCustomComponent} eventsComponent Los eventos del componente que se van a ejecutar.
     * @author HaJuegos - 17-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * // Método casual
     * beforeEventsSimplified.createBlockComponent('ha:custom_component', {
     *    onBreak(arg) {
     *       console.warn(`El bloque ${args.block.typeId} se rompió.`);
     *    }
     * } as mc.BlockCustomComponent);
     * 
     * // Método más ordenado
     * const events: mc.BlockCustomComponent = {
     *    onBreak(arg) {
     *       console.warn(`El bloque ${args.block.typeId} se rompió.`);
     *    }
     * }
     * 
     * beforeEventsSimplified.createBlockComponent('ha:custom_component', events);
     * ```
     */
    public createBlockComponent(nameComponent: string, eventsComponent: mc.BlockCustomComponent): void {
        this.onAddonStarts((args) => {
            args.blockComponentRegistry.registerCustomComponent(nameComponent, eventsComponent);
        });
    }

    /**
     * Método auxiliar que registra y ejecuta los eventos relacionados cuando se quiere registrar un custom component de un item.
     * @param {string} nameComponent Nombre del componente en cuestión a registrar.
     * @param {mc.ItemCustomComponent} eventsComponent Los eventos del componente que se van a ejecutar.
     * @author HaJuegos - 17-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * // Método casual
     * beforeEventsSimplified.createItemComponent('ha:custom_component', {
     *    onConsume(arg) {
     *       console.warn(`El item ${args.itemStack.typeId} fue consumido.`);
     *    }
     * } as mc.ItemCustomComponent);
     * 
     * // Método más ordenado
     * const events: mc.ItemCustomComponent = {
     *    onConsume(arg) {
     *       console.warn(`El item ${args.itemStack.typeId} fue consumido.`);
     *    }
     * }
     * 
     * beforeEventsSimplified.createItemComponent('ha:custom_component', events);
     * ```
     */
    public createItemComponent(nameComponent: string, eventsComponent: mc.ItemCustomComponent): void {
        this.onAddonStarts((args) => {
            args.itemComponentRegistry.registerCustomComponent(nameComponent, eventsComponent);
        });
    }

    /**
     * Método auxiliar que registra y ejecuta los eventos relacionados cuando se quiere registrar un comando custom al juego.
     * @param {mc.CustomCommand} commandData Los datos del comando a registrar
     * @param {(origin: mc.CustomCommandOrigin, ...args: any[]) => mc.CustomCommandResult | undefined} callback Los eventos a ejecutar después de haber sido activado o usado el comando. 
     * @param {?Record<string, string[]>} [customEnums] (Opcional) Opciones o valores que se registran junto con el comando en caso de ser necesario. Por ej: para que aparezca "ha juegos" al momento de poner este comando, lo considere un valor rellenable automático.
     * @author HaJuegos - 17-03-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * const commandData: mc.CustomCommand = {
     *     name: 'ha:command_test',
     *     description: 'Este es un comando de prueba',
     *     permissionLevel: mc.CommandPermissionLevel.Admin
     * };
     * 
     * beforeEventsSimplified.createCustomCommand(commandData, ((args => {
     *     const entity = args.sourceEntity as mc.Player;
     * 
     *     console.warn(`El jugador ${entity.name} ha usado el comando custom.`);
     * })));
     * ```
     */
    public createCustomCommand(
        commandData: mc.CustomCommand,
        callback: (origin: mc.CustomCommandOrigin, ...args: any[]) => mc.CustomCommandResult | undefined,
        customEnums?: Record<string, string[]>
    ): void {
        this.onAddonStarts((args) => {
            if (customEnums) {
                for (const [enumName, enumValues] of Object.entries(customEnums)) {
                    args.customCommandRegistry.registerEnum(enumName, enumValues);
                }
            }

            args.customCommandRegistry.registerCommand(commandData, callback);
        });
    }

    /**
     * Método auxiliar que registra una nueva dimensión custom en el mundo. Basado en su prefix.
     * @param {string} prefixDimension Prefix de la dimensión en cuestión a crear.
     * @returns {void}
     * @author HaJuegos - 15-07-2026
     * @public
     * @beforeEvent Método que detecta el evento antes de que suceda. Permitiendo cancelar o personalizar el evento antes de que se vea en el juego.
     * @example
     * ```ts
     * // Esto creará la nueva dimensión 'ha:backrooms'. Pero es una dimensión totalmente vacía. Debes crear todo a base de feature y feature rules.
     * beforeEventsSimplified.createCustomDimension('ha:backrooms');
     * ```
     */
    public createCustomDimension(prefixDimension: string): void {
        this.onAddonStarts((args) => {
            args.dimensionRegistry.registerCustomDimension(prefixDimension);
        });
    }
}

export const beforeEventsSimplified = new BeforeEventsSimplified();