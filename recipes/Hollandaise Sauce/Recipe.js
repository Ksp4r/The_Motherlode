const recipeData = {"title":"Hollandaise Sauce","version":"2.4.0","type":"Side","meal":["Side","Sauce"],"style":["French"],"diet":["Vegetarian","Gluten Free","Nut Free"],"hero":[],"keyword":["Fast"]}

//Version 2.4.0






h = new header(`Hollandaise Sauce`,`Side`);
	h.add('The easy way to make this classic French Sauce! The end result is just as good as making it the classic way by hand — which takes a good 15 minutes of whisking set over a double boiler and plenty of experience — except it takes 90 seconds flat and it’s foolproof.');
	h.add('I prefer using a stick blender rather than normal blender because there’s less waste / easier to scrape the sauce out.');
	h.add('Use this sauce for Eggs Benedict, over aspargus, steak – it can fancy up anything!');
	h.add('Makes about 1 &frac14; cups, enough for 8 Eggs Benedict. This sauce is rich, you don’t need much per serve!');

i = new info('Style','French');

i = new info('Prep Time', '5 min');

i = new info('Cook Time','3 min');

i = new serving('Yield', 1.25, 'Cups');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(3, ' large egg yolks','note 1');
	i.add(0.25, ' tsp cayenne pepper','or white pepper');
	i.add(0.25, ' tsp salt');
	i.add(1.5, ' tbsp lemon juice','extra to taste');
	i.add(1.5, ' tbsp water');
	i.add(175, 'g '+lnk('Clarified Butter'),'note 2');

m = new method();
	m.add('Place egg yolks in a tall narrow container that the blender stick fits in all the way to the base. Add water, lemon juice, cayanne pepper and salt. Blitz briefly to combine.');
	m.add('Melt butter in a heatproof jug until hot. <note-ref>Be very careful to ensure it doesn’t explode if using microwave!</note-ref>.');
	m.add('With the blender stick going on high, slowly pour the butter in a thin stream into the eggs over 45 seconds. <note-ref>Once all the butter is in, the sauce should be thick, creamy, smooth and pale yellow.</note-ref>');
	m.add('Blitz for a further 10 seconds, moving the stick up and down. <note-ref>If too thick, mix in warm tap water, 1 tsp at a time.</note-ref>');

m = new method('Adjust Flavouring:');
	m.add('Add a touch of extra salt if using for something non-salty like asparagus, leave salt as is if pairing with salty foods like Eggs Benedict, steak or fish.');
	m.add('Make it slightly more tangy that you want if using for something like Eggs Benedict, steak or salmon. <note-ref>It’s diluted when you eat it, and also balances the rich food.</note-ref> Make it perfectly lemony to your taste if using for something like Asparagus.');
	m.add('Use immediately, or keep warm until required – if covered and wrapped in a tea towel, it will stay warm for 15 minutes. Use warm or at room temperature. <note-ref>See note for storing and reheating.</note-ref>');

n = new notes();
	n.eggs();
		n.write('Larger eggs (eg jumbo) will work fine. Smaller eggs may NOT work because there’s not enough yolks to emulsify the butter properly.');
	n.add('For a true restaurant grade Hollandaise sauce, use ghee or clarified butter – this is the butter minus all the milk solids, and it will rock your Hollandaise Sauce to the highest level!');
		n.write('Clarified butter can be substituted for unsalted butter, in 1.5cm cubes.')
		n.write('When using unsalted butter, for a better result, after heating the butter in step 2, Let stand for just 15 seconds or so until the milky whites settle at the bottom of the jug. When adding to the sauce, leave as much of the milky whites behind as possible.');
	n.add('Leftovers can be kept in an airtight container for up to 2 days in the fridge. To reheat:');
		n.sub('If you have a super airtight container, submerge it in a bowl of very warm (but not scalding hot) tap water for 20 minutes. Stir, change water, repeat as necessary until it’s back to freshly made perfection.');
		n.sub('If your container is not airtight, then transfer to bowl, cover, then use a ramekin or similar to elevate it in a bowl of warm water.');
		n.sub('If you’re brave, you can also microwave in 10 second bursts on low – this makes me nervous, but it has worked.');
	n.add('Warm tap water can be used to loosen as needed, but use with caution. You can’t undo runny Hollandaise!.');
	n.add('Recipe is not suitable for freezing.');

n = new nutrition();
	n.energy.cals = 179;
	n.carbs.g = 1;
	n.protein.g = ;
	n.fat.g = 20;
	n.sfat.g = 12;
	n.chol.mg = 120;
	n.Na.mg = 79;
	n.K.mg = 13;
	n.sugar.g = 1;
	n.vitA.IU = 667;
	n.vitC.mg = 1;
	n.Ca.mg = 14;
	n.Fe.mg = 1;
n.show();


