const recipeData = {"title":"Baked Fish with Lemon Cream Sauce","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Fish fillet","Lemon","Cream"],"keyword":["Fast","Simple"]}

//Version 2.3.1






h = new header(`Baked Fish with Lemon Cream Sauce`,`Main`);
	h.add('A fantastic quick-fix dinner - baked fish in a lemon cream sauce, all made in ONE PAN! Don’t let the short ingredient list fool you, this tastes so good! The key to the tasty sauce is the fish juices that leeches out while baking and is essentially the broth for the sauce! ');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(4, ' fish fillets','150 - 180g each, skinless');
	i.add(50, 'g unsalted butter');
	i.add(0.25, ' cup heavy / thickened cream','Note 2');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' tbsp Dijon mustard');
	i.add(1.5, ' tbsp lemon juice');
	i.add('Salt and pepper');
	i.add(1.5, ' tbsp eschallots','finely chopped, Note 3');

i = new ingredient('To Serve:');
	i.add('Fresh parsley and lemon slices');

m = new method('');
	m.add('Preheat the oven to 200&deg;C.');
	m.add('Place fish in a baking dish, ensuring the fish isn’t crammed in too snugly. Sprinkle both sides of fish with salt and pepper.');
	m.add('Place butter, cream, garlic, mustard, lemon juice, salt and pepper in a microwave proof jug or bowl. Microwave in 2 x 30 sec bursts, stirring in between, until melted and smooth.');
	m.add('Sprinkle fish with shallots, then pour over sauce.');
	m.add('Bake for 10 - 12 minutes, or until fish is just cooked. Remove from oven and transfer fish to serving plates. Spoon over sauce, and garnish with parsley and lemon wedges if using.');

n = new notes();
	n.add('Any fillets or cutlets/steaks about 1.5 - 2cm thick will work great with this because they cook quickly in the oven.');
	n.add('Great For:');
		n.sub('Ling');
		n.sub('Tilapia');
		n.sub('Snapper');
		n.sub('Barramundi');
		n.sub('Silver Dory');
		n.sub('John Dory');
		n.sub('Basa');
		n.sub('Hokki');
		n.sub('Perch');
		n.sub('Flathead');
	n.add('OK for very lean fish: Like Swordfish or tuna (sauce adds richness!) but be VERY careful about not overcooking the fish.');
	n.add('Not Good For:');
		n.sub('Salmon (Too fatty, sauce splits)');
		n.sub('Very delicate fish like flounder or Dover Sole');
		n.sub('Small whole fish like sardines or mackerel');
	n.add('If using thicker fish fillets that take longer to cook, you might need to thin the sauce out a bit at the end with a tiny bit of water.');
	n.add('If using frozen fish, thaw completely, pat dry with paper towels to remove as much excess water as possible. Chances are, your sauce will be a little thin for your liking because frozen fish drops so much more liquid than fresh.');
	n.add(`The cream can be substituted with evaporated milk which is still quite nice. If swapping with light cream, increase mustard by ${measure(2,'i')} tsp.`);
	n.add('Small onions, also called French Onions in Australia, and just simply shallots in the US. Sub with the white part of green onions or really finely minced normal onions. Adds a little something-something to the sauce so don’t leave it out!');
	n.add('The sauce is not intended to be thick and gravy-like. It is a light lemon cream sauce, suited to fish. However, it should not be watery. Sauce consistency will differ depending on the fish that you use - different fish leech different amounts of water while baking. If you really want to thicken the sauce, just take the fish out of the baking dish and return the pan to the oven for a few minutes. It will thicken quickly so keep an eye on it!');

n = new nutrition();
	n.energy.cals = 282;
	n.protein.g = 34.1;
	n.fat.g = 16.1;
	n.sfat.g = 9.8;
	n.chol.mg = 128;
	n.carbs.g = 1;
	n.Fe.mg = 2;
	n.Na.mg = 194;
	n.K.mg = 28;
	n.Ca.mg = 50;
	n.vitA.IU = 450;
	n.vitC.mg = 4.1;
n.show();
	


