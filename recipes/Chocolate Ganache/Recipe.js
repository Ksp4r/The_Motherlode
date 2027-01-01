const recipeData = {"title":"Chocolate Ganache","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free","Gluten Free"],"hero":["Chocolate","Cream"],"keyword":["Set & Forget"]}

//Version 3.0.0






h = new header(`Chocolate Ganache`,`Dessert`);
	h.add('Made with just cream and chocolate, ganache is a baking staple with many applications that adds a spot of instant luxury! A pourable fudge sauce when warm, for glazing cakes or making drip decorations, to a spreadable and pipable frosting when cool, or for making truffles when cold. The possibilities are endless!');
	h.add('While it is simple to make, things can go wrong if made without care. So follow the directions and read the Key Points below.');
	h.add('Makes enough to frost a 1 layer cake, smear onto 12 cupcakes, or sauce for 6 to 8 sundaes.');
	
i = new info('Prep Time', '5 min');

i = new info('Cook Time','2 min');

i = new info('Cooling Time','4 hrs');

i = new serving('Yield',2 , 'Cups');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient('Dark Chocolate Ganache:');
	i.add(250, 'g dark chocolate block','up to 50% cocoa, note 1');
	i.add(250, 'ml thickened cream','note 2');
i = new ingredient('Milk Chocolate Ganache:');
	i.add(375, 'g milk chocolate block','note 1');
	i.add(125, 'ml thickened cream','note 2');
i = new ingredient('White Chocolate Ganache:');
	i.add(400, 'g white chocolate block','note 1');
	i.add(100, 'ml thickened cream','note 2');
}

m = new method();
	m.add('Using a sharp knife or serrated knife, finely chop the chocolate. Then scrape it all into a heatproof bowl. <note-ref>Including all those little powdery shards!</note-ref>');
	m.add('Place the cream in a small saucepan over heat or in a heatproof jug in the microwave. Heat until hot and steaming. <note-ref>Do NOT let it boil, or it might cause the chocolate to split or become grainy. See note 3.</note-ref>');
	m.add('Pour the hot cream over the chocolate, then spread the chocolate out so it’s as evenly covered in cream as possible. <note-ref>The cream will not fully cover the milk or white chocolate, but that’s OK.</note-ref> Leave uncovered for 10 minutes. <note-ref>See note 4.</note-ref>');
	m.add('Using a rubber spatula or spoon, stir until cream and chocolate are incorporated and silky smooth. <note-ref>See note 5.</note-ref>');
	m.add('If cooling your ganache (to spread, pipe or whip), cool it uncovered for 30 minutes. Then cover with cling wrap, press to contact the surface so you don’t get a skin forming and continue to cool.');

m = new method('For Sauce / Pourable Glaze:');
	m.add('Allow to cool for 15 minutes on the counter until it’s still runny but pourable.', 1);
	m.add('Pour over cakes as a thick chocolate glaze, over sundaes, into bowls to use for dipping, or to make drip decorations.');
	
m = new method('For Spreadable Frosting:');
	m.add('Cool to a spreadable peanut butter consistency. Cool 30 minutes on the counter then either 4 hours in the fridge, stirring every now and then for even cooling, or refridgerate overnight and leave to soften on the counter for 15 - 20 minutes', 1);
	
m = new method('For Whipped Ganache:');
	m.add('Place bowl and whisk attachment in the fridge for 20 minutes.', 1);
	m.add('Place the ganache in the bowl and whip for 2 minutes on high until it becomes fluffy and pale brown.');
	m.add('Smear or pipe onto cakes and cupcakes.');
	
n = new notes();
	n.add('You MUST use cooking chocolate, not eating chocolate. Eating chocolate simply does not melt properly. It ends up grainy and lumpy');
		n.sub('The better the chocolate, the better the ganache. Plaistowe in Australia is the best you can get at everyday stores. Cadbury blocks are a near second.');
		n.sub('Anything up to 50% cocoa is great. If it’s higher then 60% cocoa (like 70% cocoa – called “bittersweet chocolate”), it is not sweet enough to use for ganache unless you add glucose or sugar.');
		n.sub('Dark chocolate ganache is the most common ganache you see in patisseries and used for fancy cake decorations. I also like it best for its flavour and texture. It is the most luxurious and creamy.');
		n.write('Dark chocolate has a great, rich dark chocolate flavour with enough sweetness to make a perfect ganache frosting.');
		n.write('Milk chocolate is softer and sweeter than dark chocolate and typically has 12 – 20% cocoa. Because it’s softer than dark chocolate, we need less cream.');
		n.write('White chocolate is the softest and sweetest, so we use the least amount of cream.');
		n.write('Melts or chips intended for melting work fine too, but blocks tend to be better quality. Plus you’re able to chop them finer than chips, so melt better for a smoother ganache.');
	n.add('Cream must be >30% fat in order for the ganache to thicken as required. Thickened cream, heavy cream, pure cream, whipping cream and thickened whipping cream will all work. Low fat does not work, don’t try!');
	n.add('If you accidentally bring the cream to a boil, take it off the heat and let it cool, then reheat. If cream is too hot, it may split the chocolate (especially true of expensive chocolate which doesn’t have stabilisers in it).');
	n.add('If covered, condensation can make the chocolate split. While cheaper chocolate blocks, chips and melts are engineered to be more stable, expensive chocolate (which has a more pure flavour and texture) is far more sensitive to water and other foreign liquids that can make ganache split or go grainy.');
	n.add('because less cream is used for white and milk chocolate, it may need a little extra help at the end to fully melt the chocolate. Just depends how finely you chop the chocolate, the chocolate itself, warmth of your kitchen etc.');
		n.sub('If you see little lumps, check to see if it’s unmelted chocolate bits or if they are just bubbles – bubbles will disappear as it cools.');
		n.sub('If there are unmelted chocolate lumps, microwave for 20 seconds and stir gently. Repeat as necessary until fully melted and smooth.');
	n.add('Grainy ganache is different to when chocolate bits didn’t fully melt. It occurrs because the cream was too hot. But fear not, it’s fixable:');
		n.sub('Try 20 seconds in the microwave followed by a mix, repeating as necessary.');
		n.sub('If after 3 attempts it is still grainy, use an immersion blender / blender stick – this will force it into smooth submission!;');
	n.add('If you see streaks of oil, this means the ganache has split. This happens because either the cream was too hot, or you somehow got water into the mixture (eg. bowl wasn’t dry). But this too is fixable:');
		n.sub('Heat up 2 tablespoons of milk until warm (NOT boiling!).');
		n.sub('Whisk in 1 teaspoon at a time, using a handheld whisk, until it comes together. Don’t add too much otherwise the ganache will become too thin');
	n.add('If, after cooling, the ganache is too thin for your intended purpose:');
		n.sub('Melt the ganache in 30 second increments in the microwave.');
		n.sub('Melt some more chocolate separately and whisk it in until smooth. Cool and re-use;'); 
	n.add('At room temperature on cooler days will keep for 2 days, fridge for 1 week or freezer for 3 months. Fully cool before storing in an airtight container. If ganache is warm / hot, condensation will form and water may cause it to split when reheated.');
		n.write('To thaw, leave overnight in the fridge, then use a paper towel to dab away any condensed water on the surface before mixing.');
		
n = new nutrition();
	n.energy.cals = 267;
	n.carbs.g = 16;
	n.protein.g = 2;
	n.fat.g = 22;
	n.sfat.g = 13;
	n.chol.mg = 42;
	n.Na.mg = 14;
	n.K.mg = 183;
	n.fibre.g = 2;
	n.sugar.g = 10;
	n.vitA.IU = 452;
	n.vitC.mg = 1;
	n.Ca.mg = 37;
	n.Fe.mg = 2;
n.show();


