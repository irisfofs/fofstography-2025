// Custom recipes and tags that don't fit better anywhere else.

ServerEvents.recipes((event) => {
  // Wash magma cream to make it less spicy.
  event.recipes.create
    .splashing("minecraft:slime_ball", "minecraft:magma_cream")
    .id("fofs:unspicy_magma_cream");

  // Remove recipe for Interplanar Projector.
  // event.remove({ id: "exposure:interplanar_projector" });

  // Add ways to craft snow layers back into snow and snowballs directly.
  event.shaped(Item.of("minecraft:snow_block", 1), ["AA", "AA"], {
    A: "minecraft:snow",
  });
  event.shapeless(Item.of("minecraft:snowball", 1), ["minecraft:snow"]);
});

// Custom tag for Jade equipment requirement.
ServerEvents.tags("item", (event) => {
  event.add("fofs:enable_jade", "create:goggles");
  event.add("fofs:enable_jade", "minecraft:spyglass");
});
