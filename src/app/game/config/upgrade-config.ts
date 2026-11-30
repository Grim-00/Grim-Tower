import { UpgradeDefinition, UpgradeId } from "../models/upgrade-definition";

export const UPGRADE_DEFINITIONS: Readonly<Record<UpgradeId, Readonly<UpgradeDefinition>>> = {
    'damage': {
        id: 'damage',
        name: 'Damage',
        stat: 'damage',
        baseCost: 2,
        costMultiplier: 1.15,
        increment: 1
    },

    'attack-speed': {
        id: 'attack-speed',
        name: 'Attack Speed',
        stat: 'attackSpeed',
        baseCost: 3,
        costMultiplier: 1.18,
        increment: 0.1
    },

    'attack-range': {
        id: 'attack-range',
        name: 'Attack Range',
        stat: 'attackRange',
        baseCost: 15,
        costMultiplier: 1.15,
        increment: 5
    },

    'max-health': {
        id: 'max-health',
        name: 'Max Health',
        stat: 'maxHealth',
        baseCost: 2,
        costMultiplier: 1.12,
        increment: 2
    }
}