namespace Command {
    export class LootDestinationValue {
        destination: MCFunctionAST.LootDestination;
        constructor(destination: MCFunctionAST.LootDestination) { this.destination = destination; }
    }

    export class LootSourceValue {
        source: MCFunctionAST.LootSource;
        constructor(source: MCFunctionAST.LootSource) { this.source = source; }
    }

    export class LootSlotCountValue {
        count?: number;
        constructor(count?: number) { this.count = count; }
    }

    export class LootToolValue {
        tool?: string;
        constructor(tool?: string) { this.tool = tool; }
    }

    //% blockId=command_loot group="LOOT" weight=110
    //% block="LOOT destination $destination source $source"
    //% destination.shadow="mcfunction_loot_give" source.shadow="mcfunction_loot_table"
    //% inlineInputMode=external
    export function loot(destination: LootDestinationValue, source: LootSourceValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createLootCommand(destination, source));
    }

    //% blockId=mcfunction_loot_give group="LOOT" weight=100
    //% block="give loot to $target"
    //% target.shadow="mcfunction_target_selector"
    export function lootGive(target: MCFunctionFields.TargetValue): LootDestinationValue {
        return new LootDestinationValue({kind: MCFunctionAST.LootDestinationKind.Give,
            target: target ? target.target : undefined});
    }

    //% blockId=mcfunction_loot_insert group="LOOT" weight=99
    //% block="insert loot into container at $position"
    //% position.shadow="mcfunction_position_relative"
    export function lootInsert(position: MCFunctionPositionFields.PositionValue): LootDestinationValue {
        return new LootDestinationValue({kind: MCFunctionAST.LootDestinationKind.Insert,
            position: MCFunctionBlocks.areaPosition(position)});
    }

    //% blockId=mcfunction_loot_replace_block group="LOOT" weight=98
    //% block="replace container at $position slot $slotId || slot count $count"
    //% position.shadow="mcfunction_position_relative" slotId.defl=0
    //% expandableArgumentMode="enabled" count.shadow="mcfunction_loot_count_none"
    //% inlineInputMode=external
    export function lootReplaceBlock(position: MCFunctionPositionFields.PositionValue, slotId: number,
        count?: LootSlotCountValue): LootDestinationValue {
        return new LootDestinationValue({kind: MCFunctionAST.LootDestinationKind.ReplaceBlock,
            position: MCFunctionBlocks.areaPosition(position), slotId: slotId,
            count: count ? count.count : undefined});
    }

    //% blockId=mcfunction_loot_replace_entity group="LOOT" weight=97
    //% block="replace entity $target equipment $slot slot $slotId || slot count $count"
    //% target.shadow="mcfunction_target_selector" slotId.defl=0
    //% expandableArgumentMode="enabled" count.shadow="mcfunction_loot_count_none"
    //% inlineInputMode=external
    export function lootReplaceEntity(target: MCFunctionFields.TargetValue, slot: MCFunctionAST.SlotLocation,
        slotId: number, count?: LootSlotCountValue): LootDestinationValue {
        return new LootDestinationValue({kind: MCFunctionAST.LootDestinationKind.ReplaceEntity,
            target: target ? target.target : undefined, slot: slot, slotId: slotId,
            count: count ? count.count : undefined});
    }

    //% blockId=mcfunction_loot_spawn group="LOOT" weight=96
    //% block="drop loot at $position"
    //% position.shadow="mcfunction_position_relative"
    export function lootSpawn(position: MCFunctionPositionFields.PositionValue): LootDestinationValue {
        return new LootDestinationValue({kind: MCFunctionAST.LootDestinationKind.Spawn,
            position: MCFunctionBlocks.areaPosition(position)});
    }

    //% blockId=mcfunction_loot_kill group="LOOT" weight=95
    //% block="loot from killing $entity || tool $tool"
    //% entity.shadow="mcfunction_target_selector"
    //% expandableArgumentMode="enabled" tool.shadow="mcfunction_loot_tool_none"
    export function lootKill(entity: MCFunctionFields.TargetValue, tool?: LootToolValue): LootSourceValue {
        return new LootSourceValue({kind: MCFunctionAST.LootSourceKind.Kill,
            entity: entity ? entity.target : undefined, tool: tool ? tool.tool : undefined});
    }

    //% blockId=mcfunction_loot_table group="LOOT" weight=94
    //% block="loot from table $table || tool $tool"
    //% table.shadow="text" table.defl="entities/zombie"
    //% expandableArgumentMode="enabled" tool.shadow="mcfunction_loot_tool_none"
    export function lootTable(table: string, tool?: LootToolValue): LootSourceValue {
        return new LootSourceValue({kind: MCFunctionAST.LootSourceKind.Table,
            table: table, tool: tool ? tool.tool : undefined});
    }

    //% blockId=mcfunction_loot_mine group="LOOT" weight=93
    //% block="loot from mining at $position || tool $tool"
    //% position.shadow="mcfunction_position_relative"
    //% expandableArgumentMode="enabled" tool.shadow="mcfunction_loot_tool_none"
    export function lootMine(position: MCFunctionPositionFields.PositionValue, tool?: LootToolValue): LootSourceValue {
        return new LootSourceValue({kind: MCFunctionAST.LootSourceKind.Mine,
            position: MCFunctionBlocks.areaPosition(position), tool: tool ? tool.tool : undefined});
    }

    //% blockId=mcfunction_loot_count group="LOOT" weight=92
    //% block="fill $count loot slots"
    //% count.defl=1
    export function lootCount(count: number): LootSlotCountValue {
        return new LootSlotCountValue(count);
    }

    //% blockId=mcfunction_loot_count_none blockHidden=true
    //% block="slot count 사용 안 함"
    export function lootCountNone(): LootSlotCountValue {
        return new LootSlotCountValue();
    }

    export enum LootHandChoice {
        //% block="mainhand"
        MainHand,
        //% block="offhand"
        OffHand
    }

    //% blockId=mcfunction_loot_held_tool group="LOOT" weight=91
    //% block="loot tool in $hand"
    export function lootHeldTool(hand: LootHandChoice): LootToolValue {
        return new LootToolValue(hand == LootHandChoice.MainHand ? "mainhand" : "offhand");
    }

    //% blockId=mcfunction_loot_item_tool group="LOOT" weight=90
    //% block="loot tool item $item"
    //% item.shadow="mcfunction_item_custom_id"
    export function lootItemTool(item: string): LootToolValue {
        return new LootToolValue(item);
    }

    //% blockId=mcfunction_loot_tool_none blockHidden=true
    //% block="tool 사용 안 함"
    export function lootToolNone(): LootToolValue {
        return new LootToolValue();
    }
}
