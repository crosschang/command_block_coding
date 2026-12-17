import { system, world } from "@minecraft/server";
import { register } from "@minecraft/server-gametest";

function mark(testName, outcome) {
    world.sendMessage(`[QA11 GameTest] ${testName} ${outcome}`);
}

let registrationStatus = "STARTING";

try {
    register("qa11", "pass", test => {
        mark("pass", "START");
        const origin = test.worldBlockLocation({ x: 0, y: 2, z: 0 });
        const marker = { x: 1, y: 2, z: 2 };
        const position = test.worldBlockLocation(marker);
        test.setBlockType("minecraft:diamond_block", marker);
        test.assertBlockPresent("minecraft:diamond_block", marker, true);
        mark("pass", `ROTATION dx=${position.x - origin.x} dz=${position.z - origin.z}`);
        test.succeed();
        mark("pass", "SUCCESS");
    }).structureName("qa11:asymmetric").tag("qa11_batch");

    register("qa11", "fail", test => {
        mark("fail", "START");
        test.fail("QA11 expected failure");
    }).structureName("qa11:asymmetric").tag("qa11_batch");

    register("qa11", "long", test => {
        mark("long", "START");
        test.runAfterDelay(400, () => {
            test.succeed();
            mark("long", "SUCCESS");
        });
    }).structureName("qa11:asymmetric").tag("qa11_control").maxTicks(600);

    registrationStatus = "REGISTERED v1.0.2";
} catch (error) {
    registrationStatus = "REGISTRATION_ERROR " + String(error);
    console.error("[QA11 GameTest] " + registrationStatus);
}

world.afterEvents.playerSpawn.subscribe(event => {
    if (event.initialSpawn) {
        system.runTimeout(() => {
            try {
                event.player.sendMessage("[QA11 GameTest] " + registrationStatus);
            } catch (error) {
                console.warn("[QA11 GameTest] STATUS_DELIVERY_ERROR " + String(error));
            }
        }, 40);
    }
});

system.afterEvents.scriptEventReceive.subscribe(event => {
    if (event.id === "qa11gt:status") {
        world.sendMessage("[QA11 GameTest] " + registrationStatus);
    }
}, { namespaces: ["qa11gt"] });
