const recipeData = {"title":"Soft no Knead Dinner Rolls","version":"3.0.0","type":"Side","meal":["Side","Loaf"],"style":["Western"],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Soft no Knead Dinner Rolls`);
	h.add(`These soft dinner rolls are like magic! Just mix the ingredients in a bowl – no kneading, no stand mixer, no special ingredients required. These are soft, fluffy and moist, nicely salted with a touch of sweet.`);
}

if (tagStyle[0] != ''){
	let i = new info('Style');
}

{let i = new info('Prep Time','10 min');}

{let i = new info('Rise Time','2 hr 15 min');}

{let i = new info('Cook Time','15 min');}

{let s = new serving('Yield', 12, 'Rolls');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient();
	i.add(9, 'g dry yeast','note 1');
	i.add(55, 'g caster sugar','or white sugar, note 4');
	i.add(125, 'ml warm water','note 2');
	i.add(600, 'g bread flour','extra for dusting, note 3');
	i.add(1.5, ' tsp kosher salt');
	i.add(250, 'ml milk','lukewarm, note 2');
	i.add(50, 'g unsalted butter','melted and cooled');
	i.add(2, ' eggs','room temperature, beaten with a fork');
	i.add(15, 'g butter','melted, for brushing');
}

{let m = new method();
	m.add(`Place the yeast and ${measure(2, 'i')} tsp of the sugar in a medium bowl, then pour in the water and leave for 5 minutes to froth. <note-ref>Note 1</note-ref>`);
	m.add(`Place the flour, remaining sugar and salt in a bowl and mix to combine.`);
	m.add(`Make a well in the centre and add the milk, butter eggs and yeast liquid, including all froth. Mix with a wooden spoon until combined. <note-ref>It will be a thick muffin batter. Not pourable, but thick and sticky.</note-ref>`);
m = new method('1<sup>st</sup> Rise:');
	m.add(`Leave the dough in the bowl, cover with a clean, wet teatowel and place in a warm place <note-ref>25&deg;C+</note-ref> to rise for 2 hours or until almost tripled in volume. <note-ref>Dough surface should be bubbly.</note-ref>`, 4);
m = new method('Forming Balls:');
	m.add(`Line a tray with baking paper, allowing for overhang.`, 5);
	m.add(`Uncover the dough and punch to deflate, then mix briefly in the bowl to remove the bubbles.`);
	m.add(`Dust a work surface with flour. Scrape the dough on the work surface, dust the top of the dough, then shape into a log and cut into ${measure(12)} equal pieces.`);
	m.add(`Take each piece of dough and press down with palm, then use fingers to gather into a ball, flip, <note-ref>so the smooth side is up,</note-ref> then roll the dough briefly to form a ball. <note-ref>This stretches the dough on one side, which gives a nice smooth surface. use as much flour as needed to handle the dough, and avoid piercing into the wet dough.</note-ref>`);
	m.add(`Place the balls, with the smooth side up, on the tray, spray the surface with oil, <note-ref>or use cling wrap,</note-ref> then place cling wrap over the tray.`,);
m = new method('2<sup>nd</sup> Rise:');
	m.add(`Return the tray to a warm place and leave for a further 30 - 40 minutes until the dough has risen by about 75%. Partway through the rise, preheat the oven to 200&deg;C.`,10);
m = new method('Baking:');
	m.add(`Bake for 15 - 18 minutes, or until the surface is golden brown and the roll in the centre sounds hollow when tapped. <note-ref>The surface colour is the best test.</note-ref>`, 11);
	m.add(`Remove the rolls from the oven and brush with melted butter. Use the overhangs to lif the rolls onto a cooling rack and allow to cool to warm before serving.`);
}

{let n = new notes();
	n.add(`To use fresh yeast, use ${measure(27)}g. It doesn't need to be dissolved in liquid like when dry, but there's no harm in doing so, simply crumble it in and let stand until it froths like the dry.`);
		n.write(`If the yeast doesn't froth, it's no longer active and the buns won't rise.`);
	n.add(`Scalding hot milk and hot water kills the yeast. Use a finger to test the temperature. If it would make a pleasant bath, it's perfect.`);
	n.add(`Rolls are fluffier and more tender if made with bread flour rather than plain flour. However, this recipe will work with plain white flour as well.`);
	n.add(`This is not a sweet roll, but there is a touch of sweet. The sugar spread accross each roll ammounts to 1 tsp per roll. If desired, reduce the sugar to ${measure(2, 'i')} tbsp.`);
	n.add(`To make ahead, follow the recipe up to the '2<sup>nd</sup> Rise' then refridgerate for 4 - 24 hours (this becomes the 2<sup>nd</sup> Rise). Take them out 30 minutes before, then bake.`);
	n.add(`If making 24 rolls, separate the batter into 2 bowls for the 1<sup>st</sup> rise. If the dough is in one giant bowl, it may struggle to rise.`);
	n.add(`Extreme humidity can make the dough stickier after the 1<sup>st</sup> Rise and make it a little harder to form into balls. Don't knead the flour in, use it on the surface for handling only. The dough is stickier than usual dough, so the flour is specifically for minimise making contact with the stick dough.`);
	n.add(`This also works with gluten free flour, though the rolls won't be quite as fluffy, which is usually the case when substituting gluten free flour. However, they will still be surprisingly fluffy!`);
}

{let n = new nutrition();
	n.serve = '99.6g';
	n.energy.cals = 255;
	n.fat.g = 5.1;
	n.sfat.g = 2.7;
	n.tfat.g = 0.1;
	n.chol.mg = 41.5;
	n.Na.mg = 341.7;
	n.carbs.g = 44.2;
	n.fibre.g = 1.6;
	n.sugar.g = 4.7;
	n.protein.g = 7.4;
	n.vitA.IU = 113;
	n.vitC.mg = 0.25;
	n.Ca.mg = 40;
	n.Fe.mg = 2.5;
	n.show();
}


