ServerEvents.recipes((event) => {
    const id = global.id;

    //Dimensional Finder Controller

    // Machine recipes

    event.recipes.gtceu
        .assembly_line(id('dimensional_finder'))
        .itemInputs(
            'gtceu:zpm_scanner',
            '12x gtceu:zpm_sensor',
            '12x gtceu:zpm_emitter',
            '12x gtceu:zpm_field_generator',
            '12x gtceu:zpm_voltage_coil',
            '64x gtceu:fine_trinaquadalloy_wire',
            '64x gtceu:fine_trinaquadalloy_wire',
            '8x #gtceu:circuits/uv'
        )
        .inputFluids('gtceu:naquadria 34992', 'gtceu:europium 13248', 'gtceu:prismalium 11520')
        .itemOutputs('gtceu:dimensional_finder')
        .duration(3600)
        .stationResearch((researchRecipeBuilder) =>
            researchRecipeBuilder
                .researchStack(Item.of('start_core:coordinate_crystal'))
                .EUt(GTValues.VHA[ZPM])
                .CWUt(24)
        )
        .EUtVHA(ZPM);

    // todo: remove in Iota
    event
        .shapeless('start_core:coordinate_crystal', ['kubejs:coordinate_crystal'])
        .id(id('exchange_coordinate_crystals'));
});

/**
 * @param {string} realmId
 * @param {string} realm
 * @param {string} gate
 */
const dimensionGS = (realmId, realm, gate) => {
    //Dimensional Gamestages
    BlockEvents.rightClicked(`sgjourney:${gate}_stargate`, (event) => {
        const { player, item, server } = event;

        if (item.getId() !== 'start_core:coordinate_crystal' || !item.getId().match(/kubejs:.*_coordinate_crystal/)) {
            return;
        }

        let discoveredRealm =
            item.getId() === 'start_core:coordinate_crystal'
                ? item.nbt.dimension &&
                  item.nbt.is_dimension &&
                  item.nbt.is_dimension === true &&
                  item.nbt.engraved &&
                  item.nbt.engraved === true
                    ? item.nbt.dimension
                    : null
                : item.getId().split(':')[1].replace('the_', '').split('_')[0];

        if (realm !== discoveredRealm) return;

        player.stages.add(`access_${realm}`);
        server.runCommandSilent(
            `execute at ${player.username} run playsound bingus:recall player ${player.username} ~ ~ ~`
        );
        player.swing();
        player.sendSystemMessage(Text.translate(`effects.crystals.gate.${realm}`));
    });
};

dimensionGS('sgjourney', 'abydos', 'classic');
dimensionGS('minecraft', 'nether', 'milky_way');
dimensionGS('minecraft', 'end', 'milky_way');
