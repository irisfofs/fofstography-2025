// priority: 10

ServerEvents.recipes((event) => {
  // This might be too OP still. But whatever.
  event.replaceOutput(
    {
      id: "createfood:minecraft/crafting/compat/farmersdelight/rich_soil_from_crafting",
    },
    "farmersdelight:rich_soil",
    "farmersdelight:organic_compost",
  );
});
