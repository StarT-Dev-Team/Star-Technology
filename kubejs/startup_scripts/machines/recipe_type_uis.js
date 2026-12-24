global.recipeTypeUI({
    name: 'hellforge',
    size: [158, 62],
    progress: {
        pos: [98, 21],
        size: [20, 20],
        texture: GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE,
    },
    inputs: [
        { type: 'item', index: 0, pos: [70, 13], count: 2, columns: 1 },
        { type: 'fluid', index: 0, pos: [12, 4], size: [18, 54] },
        { type: 'fluid', index: 1, pos: [30, 4], count: 6, columns: 2 },
    ],
    outputs: [
        { type: 'item', index: 0, pos: [128, 31] },
        { type: 'fluid', index: 0, pos: [128, 13] },
    ],
});
