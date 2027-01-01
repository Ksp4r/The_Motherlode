const recipeData = {"title":"Eggplant Parmigiana","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Eggplant Parmigiana`,`Main`);
	h.add('There’s a little labour involved in this. But you’ll be rewarded with one of the all-time greatest vegetarian comfort foods known to mankind!');
	h.add('Assemble ahead, then pop in the oven to bake when you’re ready!');
	
i = new info('Prep Time', '40 min');
	
i = new info('Cook Time', '1, ' hr');
	
i = new serving('Yield', 8, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('Baked Eggplant Slices:');
	i.add(1800, 'g eggplant','skin on, sliced lengthways 8mm, note 1');
	i.add(0.25, ' cup olive oil','for brushing');
i = new ingredient('Layers:');
	i.add(160, 'g parmesan','finely grated');
	i.add(2, ' cups basil leaves','loosely packed, stalks reserved');
	i.add(150, 'g mozzarella','shredded, for topping, note 2');
	
i = new ingredient('Sugo:');
	i.add(2, ' tbsp extra virgin olive oil');
	i.add(1, ' onion','finely sliced');
	i.add(5, ' cloves garlic','finely minced');
	i.add(600, 'ml tomato passata','note 3');
	i.add(400, 'g canned tomato','crushed or finely chopped, note 4');
	i.add(1.5, ' tsp sugar');
	i.add(1.5, ' tbsp fresh oregano','finely chopped, or &frac12; tsp dried');
	i.add(250, 'ml water');
	i.add(0.75, ' tsp salt');
	i.add(0.25, ' tsp black pepper');
	
m = new method('Baking the Eggplant:');
	m.add('Preheat oven to 220&deg;C. Line 3 large trays with baking paper.');
	m.add('Brush eggplant slices on each side with oil.');
	m.add(' Arrange eggplant in a single layer on the trays and bake for about 35 - 45 minutes or until browning and tender, turning the eggplant halfway. <note-ref>I put the trays on the top shelf, in the middle, then I put one tray on the floor of the oven. As each tray finishes, I remove the tray and move the others up.</note-ref>');
	m.add('Remove from oven, leave on trays to cool.');
	
m = new method('Make the Sauce (Sugo):');
	m.add('Heat olive oil in a large skillet over medium-high heat. Sauté onions and garlic for 3 minutes until softened and just about to colour on the edges.');
	m.add('Pour in the passata , tomatoes, water, oregano and sugar. Stir and bring to a simmer.');
	m.add('Simmer uncovered for about 30 - 40 minutes, stirring occasionally, until thickened, adding the basil stalks halfway through cooking, so they don’t lose their flavour. <note-ref>The final consistency should be slightly thicker than a pasta sauce so it’s spreadable and not leaching liquid, but not too pasty either. Add extra water a little at a time if required during cooking if it gets too thick.</note-ref> Remove the basil stalks and discard.');
	m.add('Stir in salt and pepper. <note-ref>Remember, we get salt from the parmesan too, so no need to go overboard here.</note-ref>');
	
m = new method('Assemble and Bake:');
	m.add('Reduce the oven to 180&deg;C. Smear a little sauce on the bottom of a 23 x 33cm baking dish.');
	m.add('Lay &frac13; of the eggplant so it covers the base. <note-ref>Some overlap is OK when layering eggplant.</note-ref> Spread &frac13; of the sugo over the eggplant. Drizzle with a little olive oil. Sprinkle with &frac13; of the parmesan, and &frac13; of the basil leaves.');
	m.add('Repeat another &frac13; each of eggplant, tomato sauce, olive oil, basil and parmesan.');
	m.add('Repeat again with remaining eggplant, tomato sauce and some olive oil. Do not put basil on top layer. <note-ref>We will garnish after baking.</note-ref> Scatter with remaining parmesan, then all the mozzarella.');
	m.add('Bake for 25 mins until bubbling and golden.');
	m.add('Let it rest for 5 - 10 minutes to make it easier to slice neatly. Scatter over remaining fresh basil leaves. Cut like lasagna and serve! <note-ref> If desired, sprinkle with extra parmesan.</note-ref>');
	
n = new notes();
	n.add('No need to salt the eggplant, it makes the overall dish too salty if you do. Eggplant will become tender with the pre-baking on trays, then baking with sauce. Contrary to popular wisdom, salting is not required to draw out bitterness. It’s been bred out of modern eggplants.');
	n.add('Feel free to use other good melting cheese like cheddar, gruyère etc. These cheeses are saltier than mozzarella however, so cut back a bit on the parmesan on the top layer so the dish isn’t too salty.');
	n.add('Passata is pureed, strained tomatoes, sometimes labelled Tomato Puree in the US. It’s readily available in Australian supermarkets nowadays, alongside pasta sauces. It is smooth and thick rather than chunky like canned tomato, which means you don’t need to simmer it for a long time to break down the tomato. More crushed canned tomato can be used instead, but simmer the sauce for extra 15 minutes or so.');
	n.add('Mutti polpa / pulped tomatoes is my preferred. It’s best to use finely chopped or crushed tomato, as it will break down nicely in the required cook time. If using normal diced or chopped, then sauce will be a bit chunkier. Remember, with canned tomato, you get what you pay for. Cheap canned tomatoes tend to be quite sour and firm!');
	n.add('This dish is suitable for making ahead and freezing. Assemble parmigiana but do not bake. Cover with cling wrap and freeze. You can bake from frozen (~60 mins, check frequently) or thaw and bake per recipe timings.');
	
n = new nutrition();
	n.energy.cals = 352;
	n.carbs.g = 27;
	n.protein.g = 17;
	n.fat.g = 22;
	n.sfat.g = 8;
	n.chol.mg = 35;
	n.Na.mg = 841;
	n.K.mg = 970;
	n.fibre.g = 10;
	n.sugar.g = 15;
	n.vitA.IU = 960;
	n.vitC.mg = 19;
	n.Ca.mg = 418;
	n.Fe.mg = 3;
n.show();
	


