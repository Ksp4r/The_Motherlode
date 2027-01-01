const recipeData = {"title":"Paris Mash","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":["Potatoes"],"keyword":["Fast"]}

//Version 3.0.0






{let h = new header(`Paris Mash`);
	h.add(`This is mashed potato as served at top tier restaurants. It's soft and almost pourable, intensely buttery and has a more pure potato flavour. Restaurants double pass the potato through a mill then a fine sieve so it's 100% lump free. For this home version, I simply pass the potato through a ricer OR mash it. Nobody notices the imperfections because they're too focussed on the amazing flavour and the creamy yet fluffy texture!`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','15 min');}

{let i = new info('Cook Time','45 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient();
	i.add(1000, 'g potatoes','note 1');
	i.add(200, 'g cold unsalted butter','cubed 1.5cm, note 2');
	i.add(185, 'ml milk','warmed');
	i.add('Salt');
i = new ingredient(`to Garnish:`);
	i.add('Softened butter');
	i.add('Finely chopped parsley');
}

{let m = new method();
	m.add(`Scrub the potatoes clean and place in a large pot, covered with water. Bring to a boil, reduce the heat and simmer for 30 - 40 minutes until very soft. Drain the potatoes and return the empty pot to the stove. <note-ref>Note 3</note-ref>`);
	m.add(`using a tea towel, peel the potatoes using a small knife. <note-ref>The skin should slide off easily.</note-ref>`);
	m.add(`Return the potatoes to the pot and mash. Turn heat on low and stir for 1 minute to evaporate the excess water.`);
	m.add(`Add a few cubes of butter and a splash of milk and stir until the butter melts and is incorporated. Repeat until all the butter is used up, using the milk to adjust the consistency to taste. <note-ref>It should be soft and creamy, almost pourable.</note-ref> Season to taste with salt.`);
	m.add(`Pour into a serving bowl and use a spoon to create swirls on the surface. Top with a small dollop of butter and a tiny sprinkle of parsley and serve immediately.`);
}

{let n = new notes();
	n.add(`For the best results, use Dutch Cream, Desiree or blue royal potatoes. Otherwise use any all rounder potatoes. The potato flavour is slightly better with the recommended potatoes but the texture is very similar. For best results, use even sized potatoes so they cook at the same time.`);
	n.add(`Use cold butter for best results. Use ${measure(150)}g to be a bit sensible, but still buttery.`);
	n.add(`Cooking the potatoes whole is optional - the flavour is slightly better because the potatoes don't get waterlogged, but the difference is not significant so if you prefer to take the easier path, peel potatoes then cut into 2.5 cm. Place in pot, cover with cold water and cook for 10 - 12 minutes until soft, drain then proceed with recipe.`);
	n.add(`To keep warm, cut a circle in some baking paper and cover the surface, pressing down to remove any air bubbles. This will prevent skin from forming and keep it warm for a good 30 minutes or so. Store the mash like this if you have leftovers.`);
}

{let n = new nutrition();
	n.serve = '2 tbsp';
	n.energy.cals = 282;
	n.carbs.g = 21;
	n.protein.g = 5;
	n.fat.g = 20;
	n.sfat.g = 12;
	n.chol.mg = 54;
	n.Na.mg = 415;
	n.K.mg = 726;
	n.fibre.g = 4;
	n.sugar.g = 1;
	n.vitA.IU = 665;
	n.vitC.mg = 19;
	n.Ca.mg = 81;
	n.Fe.mg = 5.4;
}


