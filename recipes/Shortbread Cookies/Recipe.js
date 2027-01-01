const recipeData = {"title":"Shortbread Cookies","version":"3.0.0","type":"Dessert","meal":["Dessert","Cookies"],"style":["Scottish"],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Shortbread Cookies`);
	h.add(` I’m a firm believer that shortbread cookies should be sinfully buttery and delectably tender. And these are, as great shortbread cookies should be, not that sweet, quite delicate and when you bite into them, they crumble softly, as demonstrated in the VIDEO! TRICK for clean cuts, no crumbles, is to slice halfway through baking.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','5 min');}

{let i = new info('Cook Time','30 min');}

{let s = new serving('Yield', 24, 'Cookies');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient();
	i.add(250, 'g salted butter');
	i.add(90, 'g icing sugar','Note 2');
	i.add(300,'g plain flour');
}

{let m = new method();
	m.add(`Preheat the oven to 160&deg;C. <note-ref>150&edg;C fan forced.</note-ref> Butter and line a 31.5 x 23.5cm pan with baking paper, leaving overhangs.`);
	m.add(`Beat the butter until smooth. Add icing sugar and beat until combined.`);
	m.add(`Add half the flour and beat until mostly combined, <note-ref>the mixture will resemble sand,</note-ref> then beat in the remainder. Bring the dough together, by hand, into a smooth ball. <note-ref>Knead lightly if required.</note-ref>`);
	m.add(`Roughly press down into a rectangle, then transfer and press into the pan. <note-ref>Optional: roll over the top using a rolling pin or glass for a smooth surface. Don't press too hard, or the cookies will become too firm.</note-ref>`);
	m.add(`Bake for 20 minutes until the edges are very lightly golden and most of the surface is still pale gold. Remove from the oven and, working quickly, cut into desired shape. <note-ref>Optional: prick all over with a fork.</note-ref> Return pan to the oven.`);
	m.add(`Bake for a further 8 minutes or until the the surface is lightly golden. <note-ref>Not brown.</note-ref> Turn the oven off, crack it open, and leave ajar to cool for at least 1 hour.`);
	m.add(`Remove from the oven and use the paper overhang to remove the biscuits from the pan. Allow to cool fully on a rack and serve with tea.`);
}

{let n = new notes();
	n.add(`This recipe makes shortbread that is tender enough as it is, so rice flour is not needed.`);
	n.add(`Because the grains are finer, icing sugar will leave a smoother finish on the surface. There is no discernable difference between using Soft or Pure icing sugar, use whatever is available.`);
	n.add(`Instead of creaming softened butter, the butter can be rubbed in as follows. This will yield a more crumbly shortbread, but the surface will be rougher:`);
		n.sub(`Cut cold butter into 1cm cubes.`);
		n.sub(`<strong>In a food processor:</strong> Place all the flour, sugar and butter and pulse 20 times.Whizz in high for 25 seconds until it forms breadcrumbs.`);
		n.sub(`<strong>With Fingers:</strong> Place all the flour and sugar in a bowl, then add the butter. Rub the butter into the flour until it forms breadcrumbs.`);
		n.sub(`Turn out onto a work surface and proceed with the recipe.`);
	n.add(`If the weather is particularly hot, press the dough into the pan and refrigerate for 20 minutes or until chilled.`);
	n.add(`Leaving the shortbread in the oven to cool will allow the biscuits to finish cooking without the surface browning, giving a more pale surface.`);
	n.add(`Store in an airtight container for 3 days, or in the freezer for up to 2 months.`);
}

{let n = new nutrition();
	n.serve = '25g';
	n.energy.cals = 135;
	n.carbs.g = 13;
	n.protein.g = 1;
	n.fat.g = 9;
	n.sfat.g = 5;
	n.tfat.g = 1;
	n.chol.mg = 22;
	n.Na.mg = 75;
	n.K.mg = 16;
	n.fibre.g = 1;
	n.sugar.g = 4;
	n.vitA.IU = 260;
	n.Ca.mg = 4;
	n.Fe.mg = 1;
	n.show();
}


