import { system, world } from "@minecraft/server";

let received = 0;

system.afterEvents.scriptEventReceive.subscribe(({ id, message }) => {
    if (id !== "qa11:known") return;
    received++;
    const visibleSpaces = message.replace(/ /g, "␠");
    world.sendMessage(
        `[QA11 event] #${received} ${id} chars=${message.length} "${visibleSpaces}"`
    );
}, { namespaces: ["qa11"] });
