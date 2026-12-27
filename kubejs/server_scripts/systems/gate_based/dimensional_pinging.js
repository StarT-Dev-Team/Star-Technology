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
