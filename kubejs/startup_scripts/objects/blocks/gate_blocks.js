StartupEvents.registry('block', (event) => {
    /**
     * @param {string} gate
     * @param {string} type
     * @param {string} side
     * @param {string} front
     */
    const gateRingBlocks = (gate, type, side, front) => {
        event
            .create(gate + '_stargate_' + type + '_block', 'cardinal')
            .hardness(5)
            .resistance(10)
            .soundType('metal')
            .requiresTool(true)
            .noValidSpawns(true)
            .tagBlock('mineable/pickaxe')
            .tagBlock('minecraft:needs_netherite_tool').modelJson = {
            parent: 'minecraft:block/orientable',
            textures: {
                front: `kubejs:block/stargate/${gate}_stargate_block_${front}`,
                side: `kubejs:block/stargate/${gate}_stargate_block_${side}`,
                top: `kubejs:block/stargate/${gate}_stargate_block_tops`,
            },
        };
    };

    // === ASG ===
    gateRingBlocks('ancient', 'ring', 'ring', 'ring');
    gateRingBlocks('ancient', 'base', 'ring', 'base');
    gateRingBlocks('ancient', 'chevron', 'chevron', 'chevron');

    // === DSG ===
    gateRingBlocks('draconic', 'ring', 'ring', 'ring');
    gateRingBlocks('draconic', 'base', 'ring', 'base');
    gateRingBlocks('draconic', 'chevron', 'chevron', 'chevron');
});
