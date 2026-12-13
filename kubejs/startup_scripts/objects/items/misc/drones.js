StartupEvents.registry('item', (event) => {
    event
        .create('reconnaissance_drone')
        .tooltip(Text.translate('item.kubejs.reconnaissance_drone.tooltip'))
        .texture('kubejs:item/misc/extra/reconnaissance_drone');
});
