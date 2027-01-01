const recipeData = {"title":"Creamy Garlic Prawns","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Garlic Prawns`,`Main`);
	h.add('A few simple tricks give a leg-up to the sauce for a result that’s a cut above your basic recipes: deglaze the pan with a little white wine, a splash of chicken stock and sprinkle of parmesan. Because plump, sweet prawns demand the BEST sauce!');
	
i = new info('Prep Time', '5 min');
	
i = new info('Cook Time', '12 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('Garlic Marinated Prawns:');
	i.add(500, 'g peeled prawns','large/jumbo are best, note 1');
	i.add(1, ' clove garlic','finely minced');
	i.add(1, ' tbsp olive oil');
	i.add(0.5, ' tsp black pepper');
	i.add(0.5, ' tsp salt');
	i.add(15, 'g unsalted butter','to cook');
	
i = new ingredient('Creamy Garlic Sauce:');
	i.add(2, ' cloves garlic','finely minced');
	i.add(15, 'g unsalted butter');
	i.add(125, 'ml chicken / vegetable stock','low sodium');
	i.add(65, 'ml dry white wine','or more chicken stock, note 2');
	i.add(250, 'ml thickened cream');
	i.add(50, 'g parmesan','finely grated, note 3');
	i.add(2, ' tbsp parsley','finely chopped');
	
m = new method('Marinate the Prawns:');
	m.add('Place prawns, garlic, oil and pepper in a bowl. Toss to coat, set aside 20 minutes if time permits. <note-ref>no longer.</note-ref>');
	
m = new method('Cook the Prawns:');
	m.add('Stir salt through the prawns just prior to cooking. Melt butter in a large skillet over medium high heat. Add half the prawns and cook for 1 minute on each side, then remove.');
	m.add('Repeat with remaining prawns <note-ref>(you shouldn’t need more butter)</note-ref>, then remove. Scrape out excess remaining garlic from pan and add to cooked prawns.');
	
m = new method('Make the Sauce:');
	m.add('Add butter into skillet and let it melt. Add garlic and stir for 30 seconds or until light golden.');
	m.add('Add white wine, turn up heat to high. Bring to simmer while stirring base of the pan to dissolve all the golden bits into the sauce. Cook 1 minute or until it mostly evaporates and the wine smell is gone.');
	m.add('Add chicken stock and reduce until mostly gone and just a thin layer remains on base of skillet.');
	m.add('Add cream, then simmer on medium heat for 2 minutes until reduced and slightly thickened.');
	m.add('Stir through parmesan, then add the prawns back in. Taste sauce and see if more salt and pepper is needed.');
	m.add('Serve sprinkled with parsley, over mashed potato or something to soak up that fabulous sauce!');
	
n = new notes();
	n.add('This is the peeled weight, so if using whole prawns, you’ll need around 1kg (you lose half in shell and head). If using thawed like I do, thaw overnight in the fridge in a colander set over a bowl (to drain water), pat dry before using.');
	n.write('Large prawns are best for handling purposes - it’s a pain turning over loads of small prawns, plus they stay plump and juicy.');
	n.add('Wine is optional, it adds more depth of flavour into the sauce and used for deglazing the pan (dissolving the tasty golden bits left in the skillet from browning the prawns into the sauce. It’s free flavour!)');
	n.write('I use sauvignon blanc or pinot gris (because they’re my drinking wines!). Anything that’s not overly fruity (like some rieslings) or too woody (like some chardonnays) will be fine.');
	n.add('You need to grate your own parmesan to ensure that it melts. Store-bought pre-grated in any form (sandy, or fine batons) just doesn’t melt properly in sauces. When measuring, remember that freshly grated is aerated so the volume will look far greater than the weight, so you need to pack the cup down lightly (50g freshly grated parmesan is over 1 cup in volume, but &frac12; cup lightly packed in.');
	n.add('Cooked prawns can be kept up to 3 days. Reheat gently on low heat in the microwave for 2 - 3 minutes, stirring once or twice. Careful to ensure the prawns don’t cook further and become overcooked.');
	n.prawns();
	
n = new nutrition();
	n.energy.cals = 490;
	n.carbs.g = 4;
	n.protein.g = 32;
	n.fat.g = 37;
	n.sfat.g = 21;
	n.chol.mg = 423;
	n.Na.mg = 1499;
	n.K.mg = 203;
	n.fibre.g = 1;
	n.sugar.g = 1;
	n.vitA.IU = 1341;
	n.vitC.mg = 9;
	n.Ca.mg = 374;
	n.Fe.mg = 3;
n.show();
	


