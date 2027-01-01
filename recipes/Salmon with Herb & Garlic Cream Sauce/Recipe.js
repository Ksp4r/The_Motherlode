const recipeData = {"title":"Salmon with Herb & Garlic Cream Sauce","version":"2.4.0","type":"Main","meal":["Main","Seafood"],"style":[],"diet":[],"hero":["Salmon"],"keyword":[]}

//Version 2.4.0






h = new header(`Salmon with Herb & Garlic Cream Sauce`);
	h.add('This quick, creamy Salmon Sauce gets a fine dining touch with the addition of fresh tarragon and chervil. It&apos;s simply an excellent, easy salmon recipe for all those times when you want a touch of luxury with minimal effort!');

i = new info('Prep Time', '5 min');

i = new info('Marinate Time','20 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTinEats');

i = new ingredient('Salmon:');
	i.add(4, ' salmon fillets','skinless, 180g each, note 1');
	i.add(0.5, ' tsp black pepper');
	i.add(0.5, ' tsp salt');
	i.add(1, ' tbsp olive oil');
	i.add(15, 'g butter','unsalted');

i = new ingredient('Creamy Garlic Sauce:');
	i.add(2, ' cloves garlic','finely minced');
	i.add(125, 'ml dry white wine','or chicken stock, note 2');
	i.add(125, 'ml chicken / vegetable broth','low sodium');
	i.add(250, 'ml thickened cream');
	i.add(50, 'g parmesan','finely grated, note 3');
	i.add(2, ' tsp tarragon leaves','finely chopped');
	i.add(2, ' tsp chervil','finely chopped');
	i.add(2, ' tsp parsley','finely chopped, extra for garnish');

m = new method('Salmon:');
	m.add('Pat the salmon dry and sprinkle with salt and pepper.');
	m.add('Heat oil in a large, non-stick skillet over medium-high heat. Add the salmon, presentation side down, and cook for 3 minutes until golden brown.');
	m.add('Turn the salmon and cook for another 2 minutes, until the internal temperature registers 49&deg;C <note-ref>(for medium rare)</note-ref>, or until cooked to taste. <note-ref>Note 5.</note-ref> When almost cooked, add the butter. Melt, then spoon over the salmon a few times.');
	m.add('Remove the salmon onto a plate and cover loosely with foil to keep warm.');

m = new method('Creamy Garlic Sauce:');
	m.add('Add the garlic to the skillet and stir for 20 seconds or until lightly golden.');
	m.add('Add the white wine, turn the heat up to high, and bring to a simmer while stirring the base to dissolve all the golden bits into the sauce. Cook for 1 minute or until most evaporates and the wine smell is gone.');
	m.add('Add the cream and broth, then simmer on medium for 2 - 3 minutes until reduced and slightly thickened.');
	m.add('Stir through the parmesan,<note-ref> this will thicken the sauce more,</note-ref> and add the herbs. Taste sauce and add more salt and pepper as needed.');
	m.add(`Serve salmon with sauce, ensuring there is something on the side to soak up all that amazing sauce. ${lnk('Creamy Mashed Potato')} rates highly.`);

n = new notes();
	n.add('Trout is a fabulous alternative to salmon, and to be honest, this sauce will work with virtually any fish suited to pan searing.');
	n.add('Wine is optional. It adds more depth of flavour into the sauce and is used for deglazing the pan.');
		n.write(`Anything that's not overly fruity, like some sieslings, or too woody, like some chardonnays, will be fine.`)
	n.add(`You need to grate your own parmesan to ensure it melts. Store-bought, pre-grated parmesan just doesn't melt properly in sauces.`);
	n.add('Other herb combinations that work really well include:');
		n.sub('1 &frac12; tbsp dill, &frac12; tbsp parsley and 1 squirt lemon juice');
		n.sub(`1 tbsp each chives and parsley`);
	n.add('<strong>Internal Temperature of Salmon:</strong>');
		n.sub(`Rare: 43&deg;C`);
		n.sub(`Medium rare (recommended): 49&deg;C`);
		n.sub(`Medium: 54&deg;C`);
	n.add(`Cooked salmon can be kept up to 3 days. Reheat genlty on low heat. Be careful to ensure the salmon doesn't cook further.`);
	n.add(`Shave off 110 calories by using light thickened cream, skip the butter and reduce the parmesan by half. Won't have the same luxurious mouthfeel, but the flavour will be there.`);

n = new nutrition();
	n.energy.cals = 538;
	n.carbs.g = 4;
	n.protein.g = 34;
	n.fat.g = 40;
	n.sfat.g = 19;
	n.chol.mg = 177;
	n.Na.mg = 519;
	n.K.mg = 875;
	n.fibre.g = 1;
	n.sugar.g = 1;
	n.vitA.IU = 1134;
	n.vitC.mg = 1;
	n.Ca.mg = 152;
	n.Fe.mg = 2;
n.show();


