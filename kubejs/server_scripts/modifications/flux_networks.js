//requires: fluxnetworks
//requires: fluxupgrades
ServerEvents.recipes((event) => {
    const id = global.id;
    const components = global.componentMaterials;

    event.recipes.gtceu
        .large_chemical_reactor(id('flux_dust'))
        .itemInputs('32x minecraft:redstone')
        .inputFluids('minecraft:lava 64000')
        .itemOutputs('64x fluxnetworks:flux_dust')
        .duration(2400)
        .EUt(1024)
        .circuit(1);

    /** @type {(id: string) => string} */
    const fn = (id) => `fluxnetworks:${id}`;
    /** @type {(tier: number, part: string) => string} */
    const fu = (tier, part) => `fluxupgrades:tier_${tier}_flux_${part}`;

    event.remove({ id: /^fluxupgrades:tier_\d_flux_(core|plug|point|storage)$/ });

    ['flux_plug', 'flux_point', 'basic_flux_storage', 'herculean_flux_storage', 'gargantuan_flux_storage'].forEach(
        (device) => event.remove({ output: fn(device) })
    );

    [
        { storage: 'herculean_flux_storage', count: 6 },
        { storage: 'gargantuan_flux_storage', count: 36 },
    ].forEach((data) => {
        const { storage, count } = data;

        event
            .shapeless(Item.of(fu(1, 'storage'), count), [fn(storage)])
            .modifyResult((grid, result) => {
                const nbt = /** @type {any} */ (grid.find(Item.of(fn(storage))).nbt);
                const energy = nbt && nbt.FluxData ? Number(nbt.FluxData.energy || 0) : 0;

                // eslint-disable-next-line id-match
                return energy > 0 ? result.withNBT({ FluxData: { energy: Math.floor(energy / count) } }) : result;
            })
            .id(id(`${storage}_to_tier_1`));
    });

    [
        { part: 'plug', component: 'sensor' },
        { part: 'point', component: 'emitter' },
    ].forEach((data) => {
        const { part, component } = data;

        event.recipes.gtceu
            .assembler(id(`tier_1_flux_${part}`))
            .itemInputs(
                `gtceu:hv_${component}`,
                '#gtceu:circuits/hv',
                '4x fluxnetworks:flux_core',
                '4x gtceu:stainless_steel_plate',
                '2x gtceu:lumium_single_wire'
            )
            .inputFluids('gtceu:soldering_alloy 144')
            .itemOutputs(`2x ${fu(1, part)}`)
            .duration(300)
            .EUt(GTValues.VA[HV]);
    });

    event.recipes.gtceu
        .assembler(id('tier_1_flux_storage'))
        .itemInputs(
            '#gtceu:batteries/hv',
            '#gtceu:circuits/hv',
            '4x gtceu:stainless_steel_plate',
            '2x gtceu:lumium_single_wire',
            '16x fluxnetworks:flux_dust'
        )
        .inputFluids('gtceu:soldering_alloy 144')
        .itemOutputs(fu(1, 'storage'))
        .duration(300)
        .EUt(GTValues.VA[HV]);

    [
        { tier: 2, voltage: 'iv', wire: 'shellite', battery: 'lapotronic_energy_orb' },
        { tier: 3, voltage: 'luv', wire: 'twinite', battery: 'lapotronic_energy_orb_cluster' },
        { tier: 4, voltage: 'zpm', wire: 'dragonsteel', battery: 'energy_module' },
        { tier: 5, voltage: 'uv', wire: 'prismalium', battery: 'energy_cluster' },
    ].forEach((data) => {
        const { tier, voltage, wire, battery } = data;

        const {
            materials: { tierMaterial, solder },
            scaling,
        } = components[/** @type {'iv' | 'luv' | 'zpm' | 'uv'} */ (voltage)];
        const { EU } = scaling || { EU: 1 };
        const core = fu(tier, 'core');
        const previousCore = tier === 2 ? fn('flux_core') : fu(tier - 1, 'core');

        event.recipes.gtceu
            .assembler(id(`tier_${tier}_flux_core`))
            .itemInputs(
                `gtceu:${voltage}_field_generator`,
                `#gtceu:circuits/${voltage}`,
                `4x ${previousCore}`,
                `4x gtceu:${tierMaterial}_plate`,
                `4x gtceu:${wire}_single_wire`,
                `${8 * tier}x fluxnetworks:flux_dust`
            )
            .inputFluids(`gtceu:${solder} ${144 * tier}`)
            .itemOutputs(`4x ${core}`)
            .duration(600)
            .EUt(EU);

        [
            { part: 'plug', component: 'sensor' },
            { part: 'point', component: 'emitter' },
        ].forEach((data) => {
            const { part, component } = data;

            event.recipes.gtceu
                .assembler(id(`tier_${tier}_flux_${part}`))
                .itemInputs(
                    fu(tier - 1, part),
                    `gtceu:${voltage}_${component}`,
                    `#gtceu:circuits/${voltage}`,
                    `2x ${core}`,
                    `4x gtceu:${tierMaterial}_plate`,
                    `2x gtceu:${wire}_single_wire`
                )
                .inputFluids(`gtceu:${solder} ${72 * tier}`)
                .itemOutputs(fu(tier, part))
                .duration(400)
                .EUt(EU);
        });

        event.recipes.gtceu
            .assembler(id(`tier_${tier}_flux_storage`))
            .itemInputs(
                fu(tier - 1, 'storage'),
                `gtceu:${battery}`,
                `#gtceu:circuits/${voltage}`,
                `4x ${core}`,
                `2x gtceu:${tierMaterial}_plate`
            )
            .itemOutputs(fu(tier, 'storage'))
            .inputFluids(`gtceu:soldering_alloy ${144 * tier}`)
            .duration(400)
            .EUt(EU);
    });

    [1, 2, 3, 4, 5].forEach((tier) => {
        ['plug', 'point', 'storage'].forEach((part) => {
            const device = fu(tier, part);

            event
                .shapeless(Item.of(device), ['fluxnetworks:flux_configurator', device])
                .modifyResult((grid, _result) => {
                    const fluxConfigurator = grid.find(Item.of('fluxnetworks:flux_configurator'));

                    if (!fluxConfigurator || !fluxConfigurator.nbt || !fluxConfigurator.nbt.FluxConfig) {
                        return Item.of(device);
                    }

                    const data = /** @type {any} */ (fluxConfigurator.nbt.FluxConfig);
                    const newData = {
                        // eslint-disable-next-line id-match
                        FluxData: {
                            limit: data.limit,
                            networkID: data.networkID,
                            priority: data.priority,
                            disableLimit: data.disableLimit,
                            surgeMode: data.surgeMode,
                        },
                    };
                    const existingItemData = grid.find(Item.of(device)).nbt;

                    return Item.of(device).withNBT(existingItemData).withNBT(newData);
                })
                .keepIngredient('fluxnetworks:flux_configurator')
                .id(id(`configure_tier_${tier}_flux_${part}`));
        });
    });
});
